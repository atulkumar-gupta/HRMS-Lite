# from fastapi import APIRouter, HTTPException, Request, status, Query
# from typing import Optional
# from datetime import datetime, date

# from app.models.attendance import Attendance, AttendanceInDB, AttendanceStatus

# router = APIRouter()

# @router.get("/")
# async def get_all_attendance(request: Request):
#     """Get all attendance records with summary"""
#     try:
#         cursor = request.app.mongodb["attendances"].find().sort("date", -1)
#         attendance_list = await cursor.to_list(length=None)
        
#         # Convert ObjectId to string and prepare summary
#         summary = {}
#         for att in attendance_list:
#             att["_id"] = str(att["_id"])
            
#             emp_id = att["employeeId"]
#             if emp_id not in summary:
#                 summary[emp_id] = {"totalPresent": 0, "totalAbsent": 0}
            
#             if att["status"] == AttendanceStatus.PRESENT.value:
#                 summary[emp_id]["totalPresent"] += 1
#             else:
#                 summary[emp_id]["totalAbsent"] += 1
        
#         return {
#             "attendance": attendance_list,
#             "summary": summary
#         }
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching attendance: {str(e)}"
#         )

# @router.get("/employee/{employee_id}")
# async def get_attendance_by_employee(
#     employee_id: str,
#     request: Request,
#     start_date: Optional[str] = Query(None, description="Start date (YYYY-MM-DD)"),
#     end_date: Optional[str] = Query(None, description="End date (YYYY-MM-DD)")
# ):
#     """Get attendance records for a specific employee"""
#     try:
#         # Check if employee exists
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": employee_id})
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         # Build query
#         query = {"employeeId": employee_id}
        
#         if start_date or end_date:
#             query["date"] = {}
#             if start_date:
#                 try:
#                     query["date"]["$gte"] = datetime.strptime(start_date, "%Y-%m-%d").date().isoformat()
#                 except ValueError:
#                     raise HTTPException(
#                         status_code=status.HTTP_400_BAD_REQUEST,
#                         detail="Invalid start_date format. Use YYYY-MM-DD"
#                     )
#             if end_date:
#                 try:
#                     query["date"]["$lte"] = datetime.strptime(end_date, "%Y-%m-%d").date().isoformat()
#                 except ValueError:
#                     raise HTTPException(
#                         status_code=status.HTTP_400_BAD_REQUEST,
#                         detail="Invalid end_date format. Use YYYY-MM-DD"
#                     )
        
#         cursor = request.app.mongodb["attendances"].find(query).sort("date", -1)
#         attendance_list = await cursor.to_list(length=None)
        
#         # Convert ObjectId to string
#         for att in attendance_list:
#             att["_id"] = str(att["_id"])
        
#         # Calculate summary
#         total_present = sum(1 for a in attendance_list if a["status"] == AttendanceStatus.PRESENT.value)
        
#         return {
#             "attendance": attendance_list,
#             "summary": {
#                 "totalPresent": total_present,
#                 "totalAbsent": len(attendance_list) - total_present,
#                 "totalRecords": len(attendance_list)
#             }
#         }
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching attendance: {str(e)}"
#         )

# @router.post("/", status_code=status.HTTP_201_CREATED)
# async def mark_attendance(attendance: Attendance, request: Request):
#     """Mark attendance for an employee"""
#     try:
#         # Check if employee exists
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": attendance.employeeId})
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         # Prepare attendance data
#         attendance_dict = attendance.model_dump()
#         attendance_dict["date"] = attendance.date.isoformat()
        
#         # Check for existing attendance
#         existing = await request.app.mongodb["attendances"].find_one({
#             "employeeId": attendance.employeeId,
#             "date": attendance.date.isoformat()
#         })
        
#         if existing:
#             # Update existing
#             attendance_dict["updatedAt"] = datetime.now()
#             await request.app.mongodb["attendances"].update_one(
#                 {"_id": existing["_id"]},
#                 {"$set": attendance_dict}
#             )
#             existing.update(attendance_dict)
#             existing["_id"] = str(existing["_id"])
#             return existing
#         else:
#             # Create new
#             attendance_dict["createdAt"] = datetime.now()
#             attendance_dict["updatedAt"] = datetime.now()
            
#             result = await request.app.mongodb["attendances"].insert_one(attendance_dict)
            
#             created = await request.app.mongodb["attendances"].find_one({"_id": result.inserted_id})
#             created["_id"] = str(created["_id"])
#             return created
            
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error marking attendance: {str(e)}"
#         )
# /=====================================
# from fastapi import APIRouter, HTTPException, Request, status, Query
# from typing import Optional
# from datetime import datetime

# from app.models.attendance import Attendance, AttendanceInDB, AttendanceStatus

# # ✅ IMPORTANT: Router yahan define karna hai (sabse upar)
# router = APIRouter()

# # Get all attendance records
# @router.get("/")
# async def get_all_attendance(request: Request):
#     try:
#         cursor = request.app.mongodb["attendances"].find().sort("date", -1)
#         attendance_list = await cursor.to_list(length=None)
        
#         summary = {}
#         for att in attendance_list:
#             att["_id"] = str(att["_id"])
            
#             emp_id = att["employeeId"]
#             if emp_id not in summary:
#                 summary[emp_id] = {"totalPresent": 0, "totalAbsent": 0}
            
#             if att["status"] == AttendanceStatus.PRESENT.value:
#                 summary[emp_id]["totalPresent"] += 1
#             else:
#                 summary[emp_id]["totalAbsent"] += 1
        
#         return {
#             "attendance": attendance_list,
#             "summary": summary
#         }
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching attendance: {str(e)}"
#         )

# # Get attendance by employee
# @router.get("/employee/{employee_id}")
# async def get_attendance_by_employee(
#     employee_id: str,
#     request: Request,
#     start_date: Optional[str] = Query(None),
#     end_date: Optional[str] = Query(None)
# ):
#     try:
#         # Check if employee exists
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": employee_id})
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         # Build query
#         query = {"employeeId": employee_id}
        
#         # Add date filters if provided
#         if start_date or end_date:
#             query["date"] = {}
#             if start_date:
#                 query["date"]["$gte"] = start_date
#             if end_date:
#                 query["date"]["$lte"] = end_date
        
#         # Fetch attendance records
#         cursor = request.app.mongodb["attendances"].find(query).sort("date", -1)
#         attendance_list = await cursor.to_list(length=None)
        
#         # Convert ObjectId to string
#         for att in attendance_list:
#             att["_id"] = str(att["_id"])
        
#         # Calculate summary
#         total_present = sum(1 for a in attendance_list if a.get("status") == "Present")
#         total_records = len(attendance_list)
        
#         return {
#             "attendance": attendance_list,
#             "summary": {
#                 "totalPresent": total_present,
#                 "totalAbsent": total_records - total_present,
#                 "totalRecords": total_records
#             }
#         }
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching attendance: {str(e)}"
#         )

# # Mark attendance
# @router.post("/", status_code=status.HTTP_201_CREATED)
# async def mark_attendance(attendance: Attendance, request: Request):
#     try:
#         # Check if employee exists
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": attendance.employeeId})
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         # Prepare attendance data
#         attendance_dict = attendance.dict()
#         attendance_dict["date"] = attendance.date.isoformat()
        
#         # Check for existing attendance
#         existing = await request.app.mongodb["attendances"].find_one({
#             "employeeId": attendance.employeeId,
#             "date": attendance.date.isoformat()
#         })
        
#         if existing:
#             # Update existing
#             attendance_dict["updatedAt"] = datetime.now()
#             await request.app.mongodb["attendances"].update_one(
#                 {"_id": existing["_id"]},
#                 {"$set": attendance_dict}
#             )
#             existing.update(attendance_dict)
#             existing["_id"] = str(existing["_id"])
#             return existing
#         else:
#             # Create new
#             attendance_dict["createdAt"] = datetime.now()
#             attendance_dict["updatedAt"] = datetime.now()
            
#             result = await request.app.mongodb["attendances"].insert_one(attendance_dict)
            
#             created = await request.app.mongodb["attendances"].find_one({"_id": result.inserted_id})
#             created["_id"] = str(created["_id"])
#             return created
            
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error marking attendance: {str(e)}"
#         )
    # ==========================
from fastapi import APIRouter, HTTPException, Request, Query, status
from typing import Optional

router = APIRouter()

# ✅ 1. Dashboard Logic: Sabhi records fetch karega (GET /api/attendance/)
@router.get("/")
async def get_all_attendance(request: Request):
    try:
        # Sabhi records fetch karke latest date ke hisab se sort karna
        cursor = request.app.mongodb["attendances"].find().sort("date", -1)
        attendance_list = await cursor.to_list(length=100)
        
        for record in attendance_list:
            record["_id"] = str(record["_id"])
        return attendance_list
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ✅ 2. History Logic: Specific employee with Filters (GET /api/attendance/employee/{id}/)
@router.get("/employee/{employee_id}/")
async def get_attendance(
    employee_id: str, 
    request: Request,
    startDate: Optional[str] = Query(None), 
    endDate: Optional[str] = Query(None)
):
    try:
        query = {"employeeId": employee_id}
        
        # Date Filter Logic: 'YYYY-MM-DD' range match karega
        if startDate and endDate:
            query["date"] = {"$gte": startDate, "$lte": endDate}
        
        cursor = request.app.mongodb["attendances"].find(query).sort("date", -1)
        attendance_list = await cursor.to_list(length=None)
        
        for record in attendance_list:
            record["_id"] = str(record["_id"])

        # Summary Calculation for Cards
        p_count = sum(1 for x in attendance_list if x.get("status") == "Present")
        a_count = sum(1 for x in attendance_list if x.get("status") == "Absent")
        
        return {
            "attendance": attendance_list,
            "summary": {
                "totalPresent": p_count,
                "totalAbsent": a_count,
                "totalRecords": len(attendance_list)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ✅ 3. POST Logic: Mark New Attendance with Duplicate Entry Check
@router.post("/")
async def mark_attendance(request: Request):
    try:
        data = await request.json()
        
        # MongoDB insert command
        result = await request.app.mongodb["attendances"].insert_one(data)
        return {
            "message": "Attendance marked successfully", 
            "id": str(result.inserted_id)
        }
    except Exception as e:
        # ✅ Duplicate entry check (E11000 error handling)
        if "E11000" in str(e):
            raise HTTPException(
                status_code=400, 
                detail="Is date ki attendance pehle hi lag chuki hai!"
            )
        raise HTTPException(status_code=500, detail=str(e))
# from fastapi import APIRouter, HTTPException, Request, status
# from typing import List
# from datetime import datetime

# from app.models.employee import Employee, EmployeeInDB

# router = APIRouter()

# @router.get("/", response_model=List[EmployeeInDB])
# async def get_all_employees(request: Request):
#     """Get all employees"""
#     try:
#         cursor = request.app.mongodb["employees"].find()
#         employees = await cursor.to_list(length=None)
        
#         # Convert ObjectId to string
#         for emp in employees:
#             emp["_id"] = str(emp["_id"])
        
#         return employees
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching employees: {str(e)}"
#         )

# @router.get("/{employee_id}", response_model=EmployeeInDB)
# async def get_employee_by_id(employee_id: str, request: Request):
#     """Get employee by employeeId"""
#     try:
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": employee_id})
        
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         employee["_id"] = str(employee["_id"])
#         return employee
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching employee: {str(e)}"
#         )

# @router.post("/", response_model=EmployeeInDB, status_code=status.HTTP_201_CREATED)
# async def create_employee(employee: Employee, request: Request):
#     """Create a new employee"""
#     try:
#         # Check for duplicate
#         existing = await request.app.mongodb["employees"].find_one({
#             "$or": [
#                 {"employeeId": employee.employeeId},
#                 {"email": employee.email}
#             ]
#         })
        
#         if existing:
#             if existing["employeeId"] == employee.employeeId:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Employee ID already exists"
#                 )
#             if existing["email"] == employee.email:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Email already exists"
#                 )
        
#         # Create employee
#         employee_dict = employee.model_dump()
#         employee_dict["createdAt"] = datetime.now()
#         employee_dict["updatedAt"] = datetime.now()
        
#         result = await request.app.mongodb["employees"].insert_one(employee_dict)
        
#         created_employee = await request.app.mongodb["employees"].find_one({"_id": result.inserted_id})
#         created_employee["_id"] = str(created_employee["_id"])
        
#         return created_employee
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error creating employee: {str(e)}"
#         )

# @router.delete("/{employee_id}")
# async def delete_employee(employee_id: str, request: Request):
#     """Delete an employee and their attendance records"""
#     try:
#         # Delete employee
#         result = await request.app.mongodb["employees"].delete_one({"employeeId": employee_id})
        
#         if result.deleted_count == 0:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         # Delete associated attendance records
#         await request.app.mongodb["attendances"].delete_many({"employeeId": employee_id})
        
#         return {"message": "Employee deleted successfully", "employeeId": employee_id}
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error deleting employee: {str(e)}"
#         )
# ======================
# from fastapi import APIRouter, HTTPException, Request, status
# from typing import List
# from datetime import datetime

# from app.models.employee import Employee, EmployeeInDB

# # ✅ Router yahan bhi define hona chahiye
# router = APIRouter()

# @router.get("/", response_model=List[EmployeeInDB])
# async def get_all_employees(request: Request):
#     try:
#         cursor = request.app.mongodb["employees"].find()
#         employees = await cursor.to_list(length=None)
        
#         for emp in employees:
#             emp["_id"] = str(emp["_id"])
        
#         return employees
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching employees: {str(e)}"
#         )

# @router.get("/{employee_id}", response_model=EmployeeInDB)
# async def get_employee_by_id(employee_id: str, request: Request):
#     try:
#         employee = await request.app.mongodb["employees"].find_one({"employeeId": employee_id})
        
#         if not employee:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         employee["_id"] = str(employee["_id"])
#         return employee
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error fetching employee: {str(e)}"
#         )

# @router.post("/", response_model=EmployeeInDB, status_code=status.HTTP_201_CREATED)
# async def create_employee(employee: Employee, request: Request):
#     try:
#         existing = await request.app.mongodb["employees"].find_one({
#             "$or": [
#                 {"employeeId": employee.employeeId},
#                 {"email": employee.email}
#             ]
#         })
        
#         if existing:
#             if existing["employeeId"] == employee.employeeId:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Employee ID already exists"
#                 )
#             if existing["email"] == employee.email:
#                 raise HTTPException(
#                     status_code=status.HTTP_400_BAD_REQUEST,
#                     detail="Email already exists"
#                 )
        
#         employee_dict = employee.dict()
#         employee_dict["createdAt"] = datetime.now()
#         employee_dict["updatedAt"] = datetime.now()
        
#         result = await request.app.mongodb["employees"].insert_one(employee_dict)
        
#         created_employee = await request.app.mongodb["employees"].find_one({"_id": result.inserted_id})
#         created_employee["_id"] = str(created_employee["_id"])
        
#         return created_employee
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error creating employee: {str(e)}"
#         )

# @router.delete("/{employee_id}")
# async def delete_employee(employee_id: str, request: Request):
#     try:
#         result = await request.app.mongodb["employees"].delete_one({"employeeId": employee_id})
        
#         if result.deleted_count == 0:
#             raise HTTPException(
#                 status_code=status.HTTP_404_NOT_FOUND,
#                 detail="Employee not found"
#             )
        
#         await request.app.mongodb["attendances"].delete_many({"employeeId": employee_id})
        
#         return {"message": "Employee deleted successfully", "employeeId": employee_id}
#     except HTTPException:
#         raise
#     except Exception as e:
#         raise HTTPException(
#             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
#             detail=f"Error deleting employee: {str(e)}"
#         )
from fastapi import APIRouter, HTTPException, Request, status
from typing import List
from datetime import datetime
from app.models.employee import Employee, EmployeeInDB

router = APIRouter()

# 1. GET ALL EMPLOYEES
@router.get("/", response_model=List[EmployeeInDB])
async def get_all_employees(request: Request):
    try:
        cursor = request.app.mongodb["employees"].find()
        employees = await cursor.to_list(length=None)
        
        for emp in employees:
            emp["_id"] = str(emp["_id"])
        
        return employees
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching employees: {str(e)}"
        )

# 2. CREATE EMPLOYEE (With Unique ID & Email Check)
@router.post("/", response_model=EmployeeInDB, status_code=status.HTTP_201_CREATED)
async def create_employee(employee: Employee, request: Request):
    try:
        # Check for duplicate Employee ID or Email (Assignment Requirement)
        existing = await request.app.mongodb["employees"].find_one({
            "$or": [
                {"employeeId": employee.employeeId},
                {"email": employee.email}
            ]
        })
        
        if existing:
            if existing["employeeId"] == employee.employeeId:
                raise HTTPException(status_code=400, detail="Employee ID already exists")
            if existing["email"] == employee.email:
                raise HTTPException(status_code=400, detail="Email already exists")
        
        employee_dict = employee.dict()
        employee_dict["createdAt"] = datetime.now()
        employee_dict["updatedAt"] = datetime.now()
        
        result = await request.app.mongodb["employees"].insert_one(employee_dict)
        
        # Fetch the created document to return it
        created_employee = await request.app.mongodb["employees"].find_one({"_id": result.inserted_id})
        created_employee["_id"] = str(created_employee["_id"])
        
        return created_employee

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database Error: {str(e)}")

# 3. DELETE EMPLOYEE (And their Attendance)
@router.delete("/{employee_id}")
async def delete_employee(employee_id: str, request: Request):
    try:
        # Delete from employees collection
        result = await request.app.mongodb["employees"].delete_one({"employeeId": employee_id})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Employee not found")
        
        # Cleanup: Delete all attendance records for this employee too
        await request.app.mongodb["attendances"].delete_many({"employeeId": employee_id})
        
        return {"message": "Employee and their records deleted successfully", "employeeId": employee_id}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during deletion: {str(e)}")
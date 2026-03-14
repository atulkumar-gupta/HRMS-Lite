from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime, date
from enum import Enum


class AttendanceStatus(str, Enum):
    PRESENT = "Present"
    ABSENT = "Absent"


class Attendance(BaseModel):
    employeeId: str = Field(..., description="Employee ID")
    attendance_date: date = Field(..., description="Attendance date")
    status: AttendanceStatus = Field(..., description="Attendance status")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "employeeId": "EMP001",
                "attendance_date": "2024-01-15",
                "status": "Present"
            }
        },
        use_enum_values=True
    )


class AttendanceInDB(Attendance):
    id: Optional[str] = Field(None, alias="_id")
    createdAt: datetime = Field(default_factory=datetime.now)
    updatedAt: datetime = Field(default_factory=datetime.now)

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True
    )
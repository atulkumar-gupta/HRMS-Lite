from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import Optional
from datetime import datetime

class Employee(BaseModel):
    employeeId: str = Field(..., description="Unique employee ID", min_length=1)
    fullName: str = Field(..., description="Employee full name", min_length=1)
    email: EmailStr = Field(..., description="Employee email")
    department: str = Field(..., description="Employee department", min_length=1)
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "employeeId": "EMP001",
                "fullName": "John Doe",
                "email": "john.doe@company.com",
                "department": "Engineering"
            }
        }
    )

class EmployeeInDB(Employee):
    id: Optional[str] = Field(None, alias="_id")
    createdAt: datetime = Field(default_factory=datetime.now)
    updatedAt: datetime = Field(default_factory=datetime.now)
    
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True
    )
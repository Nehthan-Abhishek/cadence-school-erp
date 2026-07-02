# Cadence Database Design
Version: 1.0
Status: Draft
Author: Aylith Studios
Platform: Cadence

---

# Purpose

This document defines the complete database architecture of Cadence.

Cadence is designed as a multi-tenant School ERP and Timetable Automation SaaS platform.

Each school has complete data isolation while sharing a common application.

---

# Database Principles

The Cadence database follows these principles.

- Multi-Tenant Architecture
- Role Based Access Control (RBAC)
- Soft Delete
- Audit Logging
- UUID Primary Keys
- Public Readable IDs
- Referential Integrity
- Scalable Design
- Modular Expansion

---

# Multi-Tenant Design

Every school owns its own data.

Example

Cadence
│
├── ABC School
├── XYZ School
└── DEF School

ABC School can never access XYZ School data.

Every business table contains

schoolId

except

- Country
- State
- EducationBoard
- Permission

These are system master tables.

---

# ID Strategy

Every table has

Internal ID

UUID

Example

3de66a57-1f3b...

Visible IDs

Human readable

Example

School

CAD-IN-TN-000001

Teacher

TCH-CAD-IN-TN-000025

Student

STD-CAD-IN-TN-001592

---

# Soft Delete

Records are never permanently deleted.

Each major table contains

isDeleted

deletedAt

Instead of deleting

Teacher

↓

isDeleted = true

Historical records remain available.

---

# Audit Fields

Every business table contains

createdAt

updatedAt

createdBy

updatedBy

This allows complete activity tracking.

---

# Authentication

Tables

School

PendingRegistration

OTP

RefreshToken

User

Role

Permission

UserRole

RolePermission

---

# Master Data

Country

State

EducationBoard

Timezone

Language (Future)

AcademicBoard (Future)

---

# Academic Module

AcademicYear

Term

Class

Group

Section

Subject

ClassSubject

TeacherSubject

---

# Staff Module

TeacherProfile

CoordinatorProfile

VicePrincipalProfile

PrincipalProfile

---

# Student Module

Student

Parent

StudentParent

StudentEnrollment

---

# Infrastructure

Campus

Building

Room

---

# Timetable

WorkingDay

Period

TeacherAvailability

SubjectRequirement

Timetable

TimetableEntry

TeacherAllocation

---

# Attendance

TeacherAttendance

StudentAttendance

AttendanceSession

---

# Examination

Exam

ExamSchedule

Mark

GradeScale

ReportCard

---

# Notification

Notification

Announcement

---

# Future Modules

Fees

Transport

Hostel

Library

Inventory

Payroll

AI Analytics

---

# Database Status

Version

1.0 Draft

Authentication

Pending

Master Data

Pending

Academic

Pending

Timetable

Pending
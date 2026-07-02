# Cadence System Architecture

Version: 1.0

Status: Draft

Author: Aylith Studios

---

# Overview

Cadence is a cloud-based, multi-tenant School ERP and Timetable Automation platform.

It is designed using a layered architecture to ensure scalability, maintainability, and security.

Each school is logically isolated while sharing the same application infrastructure.

---

# Architecture

                Browser / Mobile App
                         │
                         ▼
                  React Frontend
                         │
                         ▼
                   REST API Layer
                         │
                         ▼
                Authentication Layer
                         │
                         ▼
          Role Based Access Control (RBAC)
                         │
                         ▼
                 Business Logic Layer
                      (Services)
                         │
                         ▼
                 Repository Layer
                         │
                         ▼
                    Prisma ORM
                         │
                         ▼
                 PostgreSQL Database

---

# Backend Layers

## Controllers

Receive requests from frontend.

Responsibilities

- Validate request flow
- Call services
- Return responses

Controllers never contain business logic.

---

## Services

Contains complete business logic.

Examples

- Register School
- Verify OTP
- Generate Timetable
- Assign Teacher
- Promote Students

---

## Repository

Responsible only for database operations.

No business logic.

Only CRUD operations.

---

## Prisma ORM

Acts as the bridge between backend and PostgreSQL.

---

## PostgreSQL

Stores all Cadence data.

---

# Authentication Flow

School Registration

↓

Pending Registration

↓

Generate OTP

↓

Verify OTP

↓

Create School

↓

Create Default Roles

↓

Create Admin User

↓

Login

↓

JWT Authentication

---

# User Authentication

Login

↓

JWT Access Token

↓

Refresh Token

↓

Protected APIs

↓

Logout

---

# Role Based Access Control

User

↓

UserRole

↓

Role

↓

RolePermission

↓

Permission

A single user may possess multiple roles.

Permissions determine application access.

---

# School Isolation

Every school has complete data isolation.

All business tables contain

schoolId

Example

School A

Teachers

Students

Subjects

Timetable

Attendance

School B cannot access any data belonging to School A.

---

# Timetable Engine

Input

Academic Structure

↓

Teachers

↓

Subjects

↓

Rooms

↓

Working Days

↓

Constraints

↓

Timetable Generator

↓

Conflict Detection

↓

Final Timetable

---

# Security

Password Hashing

JWT Authentication

Refresh Tokens

Role Permissions

Input Validation

SQL Injection Protection

Rate Limiting (Future)

Audit Logging

---

# Scalability

Cadence is designed to support

- Thousands of Schools
- Millions of Students
- Horizontal Scaling
- Cloud Deployment

---

# Technology Stack

Frontend

React

Backend

Node.js

Express.js

ORM

Prisma

Database

PostgreSQL

Hosting

Docker (Future)

AWS / Azure / Railway / Render (Future)

---

# Version

Draft 1.0
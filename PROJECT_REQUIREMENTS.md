# Project Name

AffordIQ: AI-Powered Shopping, Credit Assessment and Loan Management Platform

---

# Project Overview

Build a full-stack web application called AffordIQ using Flask, MySQL, HTML, CSS, Bootstrap, JavaScript, Python, and Machine Learning.

The system helps users search products, compare prices from multiple shopping platforms, evaluate their financial affordability, apply for loans if required, upload supporting documents, and communicate with bank managers for loan verification and approval.

The system must contain two roles:

1. User
2. Bank Manager

The Bank Manager login should not be visible on the home page.

Only normal users should see Login and Signup options.

The Bank Manager should access the system through a hidden manager login URL.

---

# Authentication System

## Signup Page

Route:

/signup

Fields:

* Full Name
* Email
* Mobile Number
* Password
* Confirm Password

Validation:

* Email must be unique.
* Password and Confirm Password must match.
* Mobile number should be validated.
* Store password using secure hashing.

Database Table:

users

Columns:

* id
* full_name
* email
* mobile
* password_hash
* role
* created_at

Role defaults to:

user

After successful signup:

Redirect to Login Page.

---

## Login Page

Route:

/login

Fields:

* Email
* Password

Validation:

If email exists and password is correct:

Create session.

Redirect to User Dashboard.

If email exists but password is incorrect:

Display:

Invalid Password

If email does not exist:

Display:

User Not Found

Store user session until logout.

---

## Logout

Route:

/logout

Destroy session.

Redirect to Login Page.

---

# User Dashboard

Route:

/dashboard

Only authenticated users can access.

Display:

* Welcome User
* Search Product
* My Applications
* Notifications
* Logout

---

# Product Search Module

Route:

/search

Search Box:

User enters:

Examples:

* iPhone 15
* Samsung S24
* HP Victus
* OnePlus 13

After clicking Search:

Retrieve matching products.

Data may come from:

* Product database
* Scraping system
* External APIs

Display results as cards.

Each card contains:

* Product Image
* Product Name
* RAM
* Storage
* Color
* Description
* Current Price
* Platform Name
* Rating

Buttons:

* View Product
* Apply Loan

---

# Product Details Page

Route:

/product/<product_id>

Display:

* Product Image
* Product Description
* RAM
* Color
* Storage
* Processor
* Price
* Platform
* Product Link

Buttons:

1. Buy Now
2. Apply Loan

---

# Buy Now Flow

If user clicks:

Buy Now

Redirect user to actual shopping platform.

Examples:

Amazon product URL

Flipkart product URL

Meesho product URL

No loan workflow starts.

---

# Loan Application Flow

If user clicks:

Apply Loan

Redirect to:

/loan/apply

Store selected product ID in session.

---

# Step 1: Personal Details

Collect:

* Full Name
* Age
* Gender
* Address
* Occupation
* Mobile Number

Store temporarily.

Click Next.

Redirect to Financial Details Page.

---

# Step 2: Financial Details

Collect:

* Monthly Income
* Monthly Expenses
* Existing Loans
* Credit History
* Employment Type

Store in database.

Calculate:

Disposable Income

Click Next.

Redirect to EMI Selection Page.

---

# Step 3: EMI Selection

Display:

Product Price

Available Plans:

* 6 Months
* 12 Months
* 24 Months
* 36 Months

Calculate:

* EMI Amount
* Interest Amount
* Total Amount Payable

User selects one plan.

Click Next.

Redirect to Eligibility Prediction Page.

---

# Step 4: AI Loan Eligibility Prediction

Use Machine Learning.

Model:

Random Forest or XGBoost.

Inputs:

* Income
* Expenses
* Existing Loan
* Employment Type
* Age
* Credit History

Outputs:

* Eligible
* Not Eligible

Also generate:

Approval Probability

Example:

Approval Probability: 87%

Status: Eligible

If Not Eligible:

Show alternative products.

Return to Product Search.

If Eligible:

Click Continue.

Redirect to Document Upload.

---

# Step 5: Document Upload

Upload:

* Aadhaar Card
* PAN Card
* Salary Slip
* Bank Statement

Store files inside:

uploads/

Store paths inside database.

Database Table:

documents

Columns:

* id
* application_id
* aadhaar_path
* pan_path
* salary_slip_path
* bank_statement_path

After upload:

Click Submit Application.

---

# Loan Application Storage

Create application record.

Table:

loan_applications

Columns:

* application_id
* user_id
* product_id
* selected_emi
* eligibility_score
* application_status
* submitted_at

Status initially:

Pending Review

---

# User Notification

After submission:

Display:

Application Submitted Successfully

Status:

Pending Review

---

# My Applications Page

Route:

/my-applications

Display:

* Product Name
* Loan Amount
* EMI
* Status

Statuses:

* Pending Review
* Verification Scheduled
* Approved
* Rejected

---

# Manager Login

Hidden Route:

/manager/login

Fields:

* Email
* Password

Only users with role=manager can login.

Redirect to:

/manager/dashboard

---

# Manager Dashboard

Display all applications.

Columns:

* Applicant Name
* Product Name
* Product Price
* Eligibility Score
* Status

Actions:

* View Details
* Schedule Verification
* Approve
* Reject

---

# View Application

Manager can see:

Applicant Information

* Name
* Mobile
* Address
* Occupation

Financial Information

* Income
* Expenses
* Existing Loans

AI Results

* Eligibility Score
* Approval Probability

Uploaded Documents

* Aadhaar
* PAN
* Salary Slip
* Bank Statement

---

# Schedule Verification

Manager clicks:

Schedule Verification

Select:

* Date
* Time
* Branch

Store in table:

verification_schedule

Columns:

* schedule_id
* application_id
* verification_date
* verification_time
* branch_name

Update application status:

Verification Scheduled

---

# User Notification System

When manager schedules verification:

Create notification.

Database Table:

notifications

Columns:

* notification_id
* user_id
* message
* status
* created_at

Example Notification:

Your verification has been scheduled on 15 June 2026 at 10:30 AM at Erode Branch.

Display inside user dashboard.

---

# Physical Verification Process

User visits bank branch.

Carries original documents.

Manager verifies originals.

---

# Final Decision

Manager chooses:

Approve

or

Reject

If Approve:

Application status becomes:

Approved

If Reject:

Application status becomes:

Rejected

Manager enters reason.

---

# Final Notification

User receives:

Loan Approved

or

Loan Rejected

with reason.

---

# Database Design

Tables:

1. users
2. products
3. loan_applications
4. documents
5. notifications
6. verification_schedule

Relationships:

users → loan_applications

products → loan_applications

loan_applications → documents

loan_applications → verification_schedule

users → notifications

---

# Security Requirements

* Password Hashing
* Session Management
* Role-Based Access Control
* File Upload Validation
* SQL Injection Prevention
* CSRF Protection

---

# Future AI Features

1. Price Prediction
2. Product Recommendation
3. Affordability Score
4. Buy Now Score
5. OCR Aadhaar Verification
6. Fraud Detection
7. Duplicate Document Detection

---

# Complete Navigation Flow

Home

→ Signup

→ Login

→ Dashboard

→ Search Product

→ Product Details

→ Apply Loan

→ Personal Details

→ Financial Details

→ EMI Selection

→ AI Eligibility Check

→ Document Upload

→ Submit Application

→ Pending Review

→ Manager Dashboard

→ Verification Scheduling

→ User Notification

→ Physical Verification

→ Approve or Reject

→ Final Notification

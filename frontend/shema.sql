CREATE DATABASE IF NOT EXISTS hrms;
USE hrms;

DROP TABLE IF EXISTS Employee;
DROP TABLE IF EXISTS `position`;
DROP TABLE IF EXISTS Departmant;
DROP TABLE IF EXISTS users;

CREATE TABLE Departmant (
    DepartmentID INT AUTO_INCREMENT PRIMARY KEY,
    DepartmentName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE `position` (
    PositionID INT AUTO_INCREMENT PRIMARY KEY,
    PostName VARCHAR(100) NOT NULL,
    RequiredQualification VARCHAR(150) NOT NULL,
    DepartmentID INT NOT NULL,
    FOREIGN KEY (DepartmentID) REFERENCES Departmant(DepartmentID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE Employee (
    EmployeeID INT AUTO_INCREMENT PRIMARY KEY,
    EmpFirstName VARCHAR(50) NOT NULL,
    EmpLastName VARCHAR(50) NOT NULL,
    EmpGender ENUM('Male', 'Female', 'Other') NOT NULL,
    EmpDateOfBirth DATE NOT NULL,
    EmpEmail VARCHAR(100) NOT NULL UNIQUE,
    EmpTelephone VARCHAR(20) NOT NULL,
    EmpAddress VARCHAR(150) NOT NULL,
    EmpHireDate DATE NOT NULL,
    EmpStatus ENUM('Active', 'Inactive', 'Suspended') NOT NULL DEFAULT 'Active',
    DepartmentID INT NOT NULL,
    PositionID INT NOT NULL,
    FOREIGN KEY (DepartmentID) REFERENCES Departmant(DepartmentID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    FOREIGN KEY (PositionID) REFERENCES `position`(PositionID)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(50) NOT NULL UNIQUE,
    user_password VARCHAR(255) NOT NULL
);

INSERT INTO Departmant (DepartmentName) VALUES
('Human Resources'),
('Finance'),
('Information Technology');

INSERT INTO `position` (PostName, RequiredQualification, DepartmentID) VALUES
('HR Manager', 'Bachelor Degree in Human Resource Management', 1),
('Accountant', 'Bachelor Degree in Accounting or Finance', 2),
('System Administrator', 'Bachelor Degree in Information Technology', 3);

INSERT INTO Employee (
    EmpFirstName,
    EmpLastName,
    EmpGender,
    EmpDateOfBirth,
    EmpEmail,
    EmpTelephone,
    EmpAddress,
    EmpHireDate,
    EmpStatus,
    DepartmentID,
    PositionID
) VALUES
('Alice', 'Uwase', 'Female', '1994-04-12', 'alice.uwase@example.com', '0788123456', 'Kigali, Rwanda', '2022-01-10', 'Active', 1, 1),
('David', 'Niyonzima', 'Male', '1990-08-25', 'david.niyonzima@example.com', '0788234567', 'Huye, Rwanda', '2021-06-15', 'Active', 2, 2),
('Grace', 'Mukamana', 'Female', '1996-11-03', 'grace.mukamana@example.com', '0788345678', 'Musanze, Rwanda', '2023-03-01', 'Active', 3, 3);

INSERT INTO users (user_name, user_password) VALUES
('admin', 'admin123'),
('manager', 'manager123'),
('user', 'user123');

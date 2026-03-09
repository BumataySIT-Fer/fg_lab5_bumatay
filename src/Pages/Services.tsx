import React, { useState } from "react";
import "./Services.css";

export default function EventHandling(){
    const [studentList, setStudentList] = useState<any[]>([])
    const [student, setStudent] = useState({
        name:"",
        course: "",
        address:"",
        dateOFBirth:"",
        contactInformation:"",
        citizenship:"",
        parent:"",
        emergencycontact:"",
        medicalallergy:"",
        previousSchool:"",


    });


    const handlingInputChagne = (e: React.SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget;
        const {name, value} = target;


        setStudent((prev) => ({
            ...prev,
            [name]:value
        }));
    }


    const handlingButton = (e: React.SyntheticEvent<HTMLFormElement>) =>{
        e.preventDefault();
        // alert(
        //     `Student Name: ${student.name}\n
        //     Student Course: ${student.course}\n
        //     Student Address: ${student.address}`
        // );


        alert("Student Successfully Enrolled...");


        setStudentList((list) => [...list, student])


        setStudent({name:"", course:"", address:"",dateOFBirth:"",contactInformation:"",citizenship:"",parent:"",emergencycontact:"",medicalallergy:"",previousSchool:""})
    }




    return(
        <div className="container">
            <h1>Enrollment Service</h1>
            <form onSubmit={handlingButton}>
                <table>
                    <tr>
                        <td>
                            <input type="text"
                            name = "name"
                            placeholder="Student Full Name"
                            value = {student.name}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "course"
                            placeholder="Student Course"
                            value = {student.course}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "address"
                            placeholder="Student Address"
                            value = {student.address}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "dateOFBirth"
                            placeholder="Date of Birth"
                            value = {student.dateOFBirth}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "contactInformation"
                            placeholder="Contact Information / Phone Number"
                            value = {student.contactInformation}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "citizenship"
                            placeholder="Citizenship"
                            value = {student.citizenship}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "parent"
                            placeholder="Parent/Guardian Name"
                            value = {student.parent}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "emergencycontact"
                            placeholder="Emergency Contact"
                            value = {student.emergencycontact}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "medicalallergy"
                            placeholder="Medical/Allergy Information"
                            value = {student.medicalallergy}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="text"
                            name = "previousSchool"
                            placeholder="Previous School Attended"
                            value = {student.previousSchool}
                            onChange={handlingInputChagne}/>
                        </td>
                    </tr>
                   
                    <tr>
                        <td>
                            <button>Enroll Student</button>
                        </td>
                    </tr>
                </table>
            </form>




            <h3>List of Enrolled Students</h3>
            <table>
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Course</th>
                        <th>Address</th>
                        <th>Date of Birth</th>
                        <th>Contact Information</th>
                        <th>Citizenship</th>
                        <th>Parent</th>
                        <th>Emergency Contact</th>
                        <th>Allergy</th>
                        <th>Previous School</th>
                    </tr>
                </thead>
                {studentList.map((stud,index) => (
                    <tr key = {index}>
                        <td>{stud.name}</td>
                        <td>{stud.course}</td>
                        <td>{stud.address}</td>
                        <td>{stud.dateOFBirth}</td>
                        <td>{stud.contactInformation}</td>
                        <td>{stud.citizenship}</td>
                        <td>{stud.parent}</td>
                        <td>{stud.emergencycontact}</td>
                        <td>{stud.medicalallergy}</td>
                        <td>{stud.previousSchool}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

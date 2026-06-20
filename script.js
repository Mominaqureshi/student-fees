const studentName = document.getElementById("studentName");
const month = document.getElementById("month");
const addStudent = document.getElementById("addStudent");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

const totalStudents = document.getElementById("totalStudents");
const paidStudents = document.getElementById("paidStudents");
const unpaidStudents = document.getElementById("unpaidStudents");

// Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Show Students
function displayStudents(list = students) {

    studentList.innerHTML = "";

    let paid = 0;
    let unpaid = 0;

    list.forEach((student, index) => {

        if(student.status === "Done"){
            paid++;
        }else{
            unpaid++;
        }

        studentList.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.month}</td>

            <td>
                <button
                    class="status-btn ${student.status === "Done" ? "done" : "not-done"}"
                    onclick="toggleStatus(${index})">

                    ${student.status}

                </button>
            </td>

            <td>
                <button class="action-btn delete"
                onclick="deleteStudent(${index})">

                <i class="fa-solid fa-trash"></i>

                </button>
            </td>

        </tr>
        `;
    });

    totalStudents.textContent = students.length;
    paidStudents.textContent = paid;
    unpaidStudents.textContent = unpaid;

    localStorage.setItem("students", JSON.stringify(students));

}

// Add Student

addStudent.addEventListener("click", () => {

    if(studentName.value.trim() === ""){

        alert("Please Enter Student Name");

        return;
    }

    students.push({

        name: studentName.value,
        month: month.value,
        status: "Not Done"

    });

    studentName.value = "";

    displayStudents();

});

// Toggle Status

function toggleStatus(index){

    students[index].status =
    students[index].status === "Done"
    ? "Not Done"
    : "Done";

    displayStudents();

}

// Delete Student

function deleteStudent(index){

    if(confirm("Delete this student?")){

        students.splice(index,1);

        displayStudents();

    }

}

// Search

search.addEventListener("keyup", ()=>{

    let keyword = search.value.toLowerCase();

    let filtered = students.filter(student =>

        student.name.toLowerCase().includes(keyword)

    );

    displayStudents(filtered);

});

// First Load

displayStudents();
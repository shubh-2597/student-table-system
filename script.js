

//  var student_1 = {name: "Shubham" , age: "18" , gender: "male"};
//   var student_2 = {name: "Ravi" , age: "18" , gender: "male"};
//    var student_3 = {name: "Mukesh" , age: "18" , gender: "male"};
 //const  studentsArray = [student_1,student_2,student_3,student_1,student_2,student_3,student_1,student_2,student_3,student_1,student_2,student_3,student_1,student_2,student_3,student_1,student_2,student_3];
  var studentsArray = [];

  function addStudent() {
    if(
        document.getElementById("name").value=="" ||
        document.getElementById("age").value=="" ||
        document.getElementById("gender").value==""
    ){
    alert("Please enter your details.");
    return;}
    //var age = document.getElementById("age").value;

    var studentObject = {
    name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value
  };
  studentsArray.push(studentObject);

  console.log(studentsArray);

  printTable();

   document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("gender").value = "";
  console.log(studentsArray);
   }
  function printTable(){

   var innerhtml = "";

     for(var i=0;i<studentsArray.length;i++){

          innerhtml = innerhtml +
        "<tr><td>" + (i + 1) + "</td><td>" 
        + studentsArray[i].name + "</td><td>"
         + studentsArray[i].age + "</td><td>"
         + studentsArray[i].gender +  "</td><td>"
       + "<button type='button' class='btn btn-primary'>Edit</button></td><td>"
        + "<button type='button' class='btn btn-info'>View</button></td><td>"
       + "<button type='button' class='btn btn-danger'>Delete</button></td>"
       
        +  "</tr>";
        console.log(i);

    //     innerhtml = innerhtml+"<tr><td>"+(i+1)+"</td><td>"+studentsArray[i].name+"</td><td>"+studentsArray[i].age+"</td><td>"+studentsArray[i].gender+
    // "</td><td><button type='button' class='btn btn-primary'>Edit</button></td><td><button type='button' class='btn btn-info'>View</button></td><td><button type='button' class='btn btn-danger'>Delete</button></td></tr>";
    //  }
     }
      document.getElementById("studentTableBody").innerHTML = innerhtml;
    }
printTable();

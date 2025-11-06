// ==== Firebase Configuration ====
var firebaseConfig = {
  apiKey: "AIzaSyBwc8L5D8l1wC-HFLczfnKGRZDWbRPHrWM",
  authDomain: "zawawrproject.firebaseapp.com",
  databaseURL: "https://zawawrproject-default-rtdb.firebaseio.com",
  projectId: "zawawrproject",
  storageBucket: "zawawrproject.appspot.com",
  messagingSenderId: "770052429943",
  appId: "1:770052429943:web:4000ef461e29cdc84e0e72"
};

firebase.initializeApp(firebaseConfig);
var database = firebase.database();


var userInput = document.getElementById("todoInput");
var todoList = document.getElementById("list");


function addTodo() {
  if (userInput.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter a task!",
    });
  } else {
    var todoData = {
      text: userInput.value,
      timestamp: Date.now(),
    };

    
    database.ref("todos").push(todoData);
    userInput.value = "";
  }
}


function deleteAll() {
  database.ref("todos").remove();
  todoList.innerHTML = "";
}

database.ref("todos").on("value", function (snapshot) {
  todoList.innerHTML = "";

  if (!snapshot.exists()) {
    console.log("No todos found.");
    return;
  }

  snapshot.forEach(function (childSnapshot) {
    var todo = childSnapshot.val();
    var key = childSnapshot.key;

    console.log("Todo:", todo.text, "Key:", key);

    var li = document.createElement("li");
    li.innerText = todo.text;

    // Delete button
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete-btn");
    delBtn.onclick = function () {
      database.ref("todos/" + key).remove();
    };
    li.appendChild(delBtn);

    // Add Between button
    var insertBtn = document.createElement("button");
    insertBtn.innerText = "Add Between";
    insertBtn.onclick = function () {
      var newTodo = prompt("Enter new todo to insert:");
      if (newTodo && newTodo.trim() !== "") {
        database.ref("todos").push({
          text: newTodo,
          timestamp: Date.now(),
        });
      }
    };
    li.appendChild(insertBtn);

    todoList.appendChild(li);
  });
});

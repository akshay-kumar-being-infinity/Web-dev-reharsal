// alert("Hello from JS");

// var user = {
//     "name" : "Akshay",
//     "gender" : "male"
// }

var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
];

var id = 0;

function toggleUser(){
    id = 1 - id;
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userName.innerHTML = users[id].name;
    userImage.src = users[id].image;
    userGender.innerHTML = users[id].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api")
        .then(function(res){
            return res.json()
        })
        .then(function(data){
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");
            var userImage = document.getElementById("user-image");

            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(err){
            console.log("Error occured : " + err);
        })

}
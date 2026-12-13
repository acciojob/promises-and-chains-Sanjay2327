//your JS code here. If required.
const form = document.querySelector("form");
const age = document.getElementById("age");
const myname = document.getElementById("name");
const btn = document.getElementById("btn");

const promise = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if (age.value > 18) {
                resolve(`Welcome, ${myname.value}  . You can vote.`);
            } else {
                reject(`Oh sorry ${myname.value}, . You aren't old enough.`);
            };
        }, 4000);
    })

};




form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (age.value.trim() === "" || myname.value.trim() === "") {
        alert("Please enter valid details.")
        return;
    }
    promise()
        .then((data) => alert(data))
        .catch((err) => alert(err));

});

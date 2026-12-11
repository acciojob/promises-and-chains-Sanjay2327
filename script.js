//your JS code here. If required.
const age = document.getElementById("age");
const name = document.getElementById("name");
const btn = document.getElementById("btn");

const promise = () => {  new Promise ((resolve , reject) => {
	if(age.value > 18 ){
		setTimeout(() => {
				resolve (alert("Welcome, "`${name.value}` " . You can vote.")) ;
		}, 4000) ;
	}else {
		setTimeout(() => {
				reject (alert("Oh sorry "`${name.value}` " . You aren't old enough.")) ;
		}, 4000) ;
	}
})
};

promise.then((data) => console.log(data))  ;
        .catch((err) => console.log(err))  ;

btn.addEventListener("click" , promise) ;

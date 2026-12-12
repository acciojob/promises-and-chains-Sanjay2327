//your JS code here. If required.
const age = document.getElementById("age");
const myname = document.getElementById("name");
const btn = document.getElementById("btn");

const promise = () => { 
	return new Promise ((resolve , reject) => {
	
		setTimeout(() => {
			if(age.value > 18 ){
				resolve (alert("Welcome, "`${myname.value}` " . You can vote.")) ;
			}else {
				reject (alert("Oh sorry "`${myname.value}` " . You aren't old enough.")) ;
			};
		}, 4000) ;
})
	promise.then((data) => console.log(data))  ;
        .catch((err) => console.log(err))  ;
};



btn.addEventListener("submit" , promise) ;

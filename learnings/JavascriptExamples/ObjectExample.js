const loginData = {

    username: "admin",
    password: "admin123",
    url: "http://example.com/login",
}

console.log("The url is", loginData.url);

console.log("The username is", loginData.username);

console.log("The password is", loginData.password);

const employee = {
    name: "John Doe",
    skills: ["JavaScript", "Python", "Java"],
}

console.log(employee.skills[0]);

for(let skill of employee.skills){

    console.log("This is the skill", skill);
}

const student={

    name: 'sam',
    address: {
        city: 'Hyderabad',
        state: 'Telangana',
        country: 'India',
    },
    subjects: ['Math', 'Science', 'History'],
    add: function(a,b){
        return a+b;
    }
}

console.log(student.address.city);
console.log(student.subjects[1]);
console.log(student.add(5, 10));
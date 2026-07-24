const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", function () {
Swal.fire({
  title: "done",
  icon: "success",
  draggable: true
});});

const arrow = document.getElementById("arrow");

window.addEventListener("scroll", () => {

    if (window.scrollY > 0) {
        arrow.classList.remove("d-none");
    } else {
        arrow.classList.add("d-none");
    }

});



const courses = [
    {
        id: 1,
        title: "أساسيات HTML & CSS",
        launchDate: "2026-07-20", 
        description: "تعلم بناء وتنسيق صفحات الويب المبتدئة."
    },
    {
        id: 2,
        title: "احترف Bootstrap 5",
        launchDate: "2026-07-22", 
        description: "تصميم مواقع متجاوبة مع كافة الشاشات بسرعة."
    },
    {
        id: 3,
        title: "أساسيات JavaScript",
        launchDate: "2026-08-15", 
        description: "إضافة التفاعلية والـ Logic لموقعك."
    },
    {
        id: 4,
        title: "تطبيقات الويب المتكاملة",
        launchDate: "2026-09-01", 
        description: "بناء مشاريع حقيقية شاملة."
    }
];
const words = ["ابدأ", "رحلتك", "في", "عالم", "البرمجة", "اليوم"];
const text = document.getElementById("text");

let i = 0;

const interval = setInterval(() => {
    const span = document.createElement("span");
    span.classList.add("word");
    span.textContent = words[i] + " ";

    text.appendChild(span);

    i++;

    if (i === words.length) {
        clearInterval(interval);
    }
}, 100);

// 2. دالة حساب الأيام المتبقية وتحديد الحالة (Logic)
function processCourseData(courseList) {
    const today = new Date();

    return courseList.map(course => {
        const launch = new Date(course.launchDate);
        const timeDiff = launch - today;
        const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
        
        let status = "";
        if (daysLeft <= 0) {
            status = "متاح الآن";
        } else {
            status = "قريباً";
        }

        return {
            ...course,
            daysLeft: daysLeft > 0 ? daysLeft : 0,
            status: status
        };
    });
}

function renderCourses(filteredStatus = 'all') {
    const processedCourses = processCourseData(courses);
    const container = document.getElementById('courses-container');
    container.innerHTML = '';

    console.log("--- قائمة الكورسات والحالة ---");

    processedCourses.forEach(course => {
        if (filteredStatus === 'all' || course.status === filteredStatus) {
            console.log(`كورس: ${course.title} | الحالة: ${course.status} | المتبقي: ${course.daysLeft} يوم`);

            const badgeClass = course.status === 'متاح الآن' ? 'bg-success' : 'bg-warning text-dark';
            const daysText = course.status === 'متاح الآن' 
                ? 'الكورس متاح مجاناً' 
                : `متبقي على الإطلاق: ${course.daysLeft} يوم`;

            const cardHTML = `
                <div class="col-md-6 col-lg-3">
                    <div class="card h-100 shadow-sm border-0">
                        <div class="card-body d-flex flex-column">
                            <span class="badge ${badgeClass} mb-2 w-auto align-self-start">${course.status}</span>
                            <h5 class="card-title fw-bold">${course.title}</h5>
                            <p class="card-text text-muted flex-grow-1">${course.description}</p>
                            <small class="text-primary fw-bold mb-3">${daysText}</small>
                            <button class="btn btn-outline-primary w-100">تفاصيل الكورس</button>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += cardHTML;
        }
    });
}

function filterCourses(status) {
    renderCourses(status);
}

document.addEventListener('DOMContentLoaded', () => {
    renderCourses('all');
});

let userName=document.getElementById('userName');
let userEmail=document.getElementById('userEmail');
let userPassword=document.getElementById('userPassword');
let nameAlert=document.getElementById('nameAlert');
let emailAlert=document.getElementById('emailAlert');
let passwordAlert=document.getElementById('passwordAlert');
let registration=document.getElementById('registration');
let existUser=document.getElementById('existUser');
let successUser=document.getElementById('successUser')
let users=[];
if(localStorage.getItem("users")!==null){
    users=JSON.parse(localStorage.getItem("users"))
}
registration.addEventListener("submit",function(e){
    e.preventDefault();
    if(checkIfAllInputsAreValid()){
       console.log("user is added")
        ,addUser()
    }
})

function addUser(){
    let newUser={
        name:userName.value,
        email:userEmail.value,
        password:userPassword.value

    };
if(isExist(newUser) == true){
    console.log("email already exists");
}
else{
    users.push(newUser);
}
}
function isExist(newUser){
    for (let i = 0; i < users.length; i++) {

        if(users[i].email.toLowerCase() == newUser.email.toLowerCase()){
            return true;
        }

    }

    return false; 
}

function validation(regex,element,msgOfAlert) {
    let pattern=regex;
if (pattern.test(element.value)==true) {

    msgOfAlert.classList.replace("d-block","d-none")
return true;
}else{
    msgOfAlert.classList.replace("d-none","d-block")
 return false;
}
}

function checkIfAllInputsAreValid() {
    if(
        validation(/^[a-zA-Z]+ [a-zA-Z]+$/,userName,nameAlert)&&
        validation(/^[a-zA-Z0–9._-]+@[a-zA-Z0–9.-]+\.[a-zA-Z]{2,4}$/,userEmail,emailAlert)
        &&
        validation(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?=.{8,}).*$/,userPassword,passwordAlert)
    ){
      
        return true;
    }else{
       
        return false;
    }
}
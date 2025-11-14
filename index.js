let userName = document.getElementById("userName");
let password = document.getElementById("password");
let number = document.getElementById("number");
let output = document.querySelector("tbody.list");

let selectedRow = null;
let datalist = [];

document.getElementById("submit").addEventListener("click", () => {

    validation(userName, "لطفا فیلد را پرکنید")
    validation(password, "لطفا فیلد را پر کنید")
    validation(number, "لطفا فیلد را پر کنید")
    
    if (userName.value == "" || password.value == "" || number.value == "") {

        return;

    }



    if (selectedRow == null) {
        let datainput = {
            userName: userName.value,
            password: password.value,
            number: number.value,
            time: calender()
        };
        datalist.push(datainput);
        notyfication("با موفقیت انجام شد", "success");
    } else {
        updateRow();
    }

    randerTable();

    userName.value = "";
    password.value = "";
    number.value = "";
    selectedRow = null;
});

function randerTable() {
    output.innerHTML = "";
    datalist.forEach((item, index) => {
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.userName}</td>
            <td>${item.password}</td>
            <td>${item.number}</td>
            <td>${item.time}</td>
            <td><button class="delete" onclick="Delete(${index})">Delete</button></td>
            <td><button class="update" onclick="update(${index})">Update</button></td>
        `;

        output.append(tr);
    });
}

function Delete(index) {
    datalist.splice(index, 1);
    randerTable();
    notyfication("حذف با موفقیت انجام شد", "delete");
}

function update(index) {
    selectedRow = index;
    userName.value = datalist[index].userName;
    password.value = datalist[index].password;
    number.value = datalist[index].number;
}

function updateRow() {
    datalist[selectedRow].userName = userName.value;
    datalist[selectedRow].password = password.value;
    datalist[selectedRow].number = number.value;
    notyfication("آپدیت با موفقیت انجام شد", "update");
    selectedRow = null;
}

function calender() {
    let date = new Date();
    let week = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
    return `${week[date.getDay()]} | ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
}

function validation(element, error) {

    if (element.value == "") {

        element.closest("label").setAttribute("data-error", error)

    } else {
        element.closest("label").removeAttribute("data-error")
    }

}

function notyfication(message, type) {
    let notyfy = document.getElementById('notyfy');
    notyfy.textContent = message;

    notyfy.classList.add("show");

    switch (type) {
        case "success":
            notyfy.style.backgroundColor = "green";
            break;
        case "delete":
            notyfy.style.backgroundColor = "red";
            break;
        case "update":
            notyfy.style.backgroundColor = "orange";
            break;
    }

    setTimeout(() => {
        notyfy.classList.remove("show");
    }, 2000);
}

let warriors = [
{ id: "W001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
{ id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
{ id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
{ id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
{ id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 }
];
let choice;
const listWarriors = (displayWarriors) => {
        displayWarriors.forEach((index)=>{
        console.log(`${index.id} - ${index.name} - ${index.class} - ${index.attack} - ${index.defense}`);
    });
};
const addNewWarriors = (newlistWarriors) =>{
    let newId = parseInt(prompt("Mời bạn nhập vào ID: "));
    let idNew = warriors.some((warrior)=>{
            return warrior.id.toLowerCase().trim() === newId});
   if (idNew) {
            console.log("ID đã tồn tại !!!");
   }else if(newId == ""){
        alert("Nhập ko được để trống vui lòng nhập lại");
        return;
    }
    let newName = prompt("Mời bạn nhập vào Name: ");
    let nameNew = warriors.some((warrior)=>{
            return warrior.name.toLowerCase().trim() === newName.toLowerCase().trim()});
   if (nameNew) {
       console.log("Tên chiến binh đã có trong guild !!!");
   }else if(newName == ""){
        alert("Nhập ko được để trống vui lòng nhập lại");
        return;
    }
    let newClass = prompt("Mời bạn nhập vào Class của bạn: ");
    let classNew = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];
   if (!classNew.includes(newClass)) {
    alert(`Không hợp lệ vui lòng nhập các class có sẵn trong (${classNew})`);
    return
   }else if(newClass == ""){
        console.log("Nhập ko được để trống vui lòng nhập lại");
        return;
    }
    let newAttack = parseInt(prompt("Mời bạn nhập vào Attack của nhân vật: "));
    let attackNew = warriors.some((warrior)=>{
            return warrior.attack === newAttack});
   if (newAttack <1 || newAttack >100) {
        alert("Vui lòng nhập lại");
        return;
   }else if(newAttack == ""){
        alert("Nhập ko được để trống vui lòng nhập lại");
        return;
    };
    let newDefense = parseInt(prompt("Mời bạn nhập vào Defense của nhân vật: "));
    let denfenseNew = warriors.some((warrior)=>{
            return warrior.defense === newDefense});
   if (denfenseNew) {
            console.log("ID đã tồn tại !!!");
   }else if(newDefense == ""){
        alert("Nhập ko được để trống vui lòng nhập lại");
        return;
    }else if(newDefense >=0){
        alert("Vui lòng nhập lại");
        return;
    };
    
    let newWarriors = {
        id: newId,
        name: newName,
        class: newClass,
        attack: newAttack,
        defense: newDefense,
    }
    warriors.push(newWarriors);
    console.log(`Đã thêm vào thành công ${newWarriors.name} đã gia nhập Guild`);
    
    
};
const deleteWarriors = (deleteListWarriors) =>{
    let deleteWarriorsByName = prompt("Nhập nhân vật bạn muốn xóa");
    let findWarrior = warriors.some((warrior)=>{
        return warrior.name.toLocaleLowerCase().trim() === deleteWarriorsByName.toLocaleLowerCase().trim()
    });
    
    if (!findWarrior ) {
        alert(`chiến binh ${deleteWarriorsByName} không có trong guild`);
        return;
    } else {
       let searchWarrior= prompt("yêu cầu xác nhận (yes/no)");
        if(searchWarrior == "YES" || "yes"){
            const index = warriors.findIndex((warrior) => {
            return warrior.name.toLowerCase().trim() === deleteWarriorsByName.toLowerCase().trim();
        });
        warriors.splice(index, 1);
        alert(`Đã xóa chiến binh ${deleteWarriorsByName} thành công!`);
            
        }else{
            alert(`Đã hủy thao tác xóa.`);
            return;
        }
    }
}

do {
    choice =+ prompt(
    `   
    ====================================
    ANCIENT WARRIORS GUILD - QUẢN LÝ GUILD
    ====================================
    1. Hiển thị danh sách chiến binh hiện tại
    2. Thêm chiến binh mới
    3. Xóa chiến binh
    4. Cập nhật thông tin chiến binh
    5. Tìm kiếm chiến binh (theo tên hoac class)
    6. Tính tổng sức mạnh guild (attack + defense)
    7. Sắp xếp danh sách theo attack
    8. Kiểm tra độ cân bang guild theo class
    9. Mô phỏng trận chiến 1v1
    0. Thoát chương trình
    ====================================`
    
    )
    switch (choice) {
        case 1:
            listWarriors(warriors);
            break;
        case 2:
            addNewWarriors(warriors);
            break;
        case 3:
            deleteWarriors(warriors);
            break;
        case 4:
            
            break;
        case 5:
            
            break;
        case 6:
            
            break;
        case 7:
            
            break;
        case 8:
            
            break;
        case 9:
            
            break;
        case 0:
            
            break;
    
        default:
            break;
    }
} while (choice != 0);



let DB = [ {날짜 : '2025-06-19' , 항목 : "점심식사" , 금액 : 9000}, 
    {날짜 : '2025-06-19' , 항목 : "교통비" , 금액 : 1500}];  
let html = ' '


function 등록함수(){
    
    let tbody = document.querySelector('#tbody')
    const a = document.querySelector('.날짜입력')
    const b = document.querySelector('.항목입력')
    const c = document.querySelector('.금액입력')

    let 날짜 = a.value
    let 항목 = b.value
    let 금액 = c.value
   
    let data = {날짜 , 항목 , 금액}
    
    alert('등록되었습니다.')
    
    let html = ' '

    DB.push(data)
    for(i = 0 ; i < DB.length ; i++){
        html += `<tr>
                <th> ${DB[i].날짜} </th>
                <th> ${DB[i].항목} </th>
                <th> ${DB[i].금액} </th>
            </tr>`
    }
    
    tbody.innerHTML = html
}


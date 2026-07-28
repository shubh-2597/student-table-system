function table(){
    var input_value = document.getElementById("number").value;
    var final_value = "";
    for (var i=0; i<=10; i++){
        final_value = final_value + "<tr><td>" + input_value + "</td><td>" + "x" +"</td><td>" + i + "</td><td>" + "=" +"</td><td>" + (input_value*i) + "</td>" + "</tr>"
    }
    document.getElementById("result").innerHTML = final_value;
}
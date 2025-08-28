// var arr = ["Hamza", "Ahmed", "Shaikh", 18, true]

// arr.splice(4,1)

// document.writeln(arr)


var tableValue = +prompt("Enter Value");
var tableLenght = +prompt("Enter Length");

for (var i =1; i<=tableLenght; i++){
    document.writeln (tableValue + " x " +  i + " = " + (tableValue * i) + "<br>")
}

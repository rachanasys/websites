function add(){
    console.log("i am javascript, i am working!!!")
    let a=Number(document.getElementById('a').value);
    let b=Number(document.getElementById('b').value);
    //window.alert(a)
    let sum;
    sum=a+b;
    document.getElementById('answer').innerHTML="sum= " +sum;
    //alert('I love javascript!!!!')
}

function sub(){
    //console.log("i am javascript, i am working!!!")
    let a=Number(document.getElementById('a').value);
    let b=Number(document.getElementById('b').value);
    //window.alert('performing substraction.....')
    let sub;
    sub=a-b;
    document.getElementById('answer').innerHTML="difference= " +sub;
    
}
//alert('I love javascript!!!!')

function mul(){
    //console.log("i am javascript, i am working!!!")
    let a=Number(document.getElementById('a').value);
    let b=Number(document.getElementById('b').value);
    //window.alert('performing substraction.....')
    let mul;
    mul=a*b;
    document.getElementById('answer').innerHTML="Product= " +mul;
    
}

function div(){
    //console.log("i am javascript, i am working!!!")
    let a=Number(document.getElementById('a').value);
    let b=Number(document.getElementById('b').value);
    //window.alert('performing substraction.....')
    let div;
    div=a/b;
    document.getElementById('answer').innerHTML="Quotient= " +div;
    
}
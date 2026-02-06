// question1

var a = 10;

    document.write("The value of a is: " + a);
    

    // Pre-increment
    document.write("The value of ++a is: " + (++a));
    document.write("<br>");
    document.write("Now the value of a is: " + a);
    document.write("<br><br>");

    // Post-increment
    document.write("The value of a++ is: " + (a++));
    document.write("<br>");
    document.write("Now the value of a is: " + a);
    document.write("<br><br>");

    // Pre-decrement
    document.write("The value of --a is: " + (--a));
    document.write("<br>");
    document.write("Now the value of a is: " + a);
    document.write("<br><br>");

    // Post-decrement
    document.write("The value of a-- is: " + (a--));
    document.write("<br>");
    document.write("Now the value of a is: " + a);



// question2

     var a = 2;
  var b = 1;

 
  document.write("Initial value of a is: " + a + "<br>");
  document.write("Initial value of b is: " + b + "<br><br>");


  var step1 = --a;
  document.write("The value of --a is: " + step1 + "<br>");
  document.write("Now a is: " + a + "<br><br>");

  
  var step2 = step1 - (--b);
  document.write("The value of --a - --b is: " + step2 + "<br>");
  document.write("Now b is: " + b + "<br><br>");


  var step3 = step2 + (++b);
  document.write("The value of --a - --b + ++b is: " + step3 + "<br>");
  document.write("Now b is: " + b + "<br><br>");

 
  var result = step3 + (b--);
  document.write("The value of --a - --b + ++b + b-- is: " + result + "<br><br>");

  document.write("<strong>Final Values:</strong><br>");
  document.write("a = " + a + "<br>");
  document.write("b = " + b + "<br>");
  document.write("result = " + result);



// question3

    var userName = prompt("Enter your name:");
  alert("Welcome " + userName);



    var num = prompt("Enter a number for table");

  if (num === "" || num === null) {
    num = 5;
  }

  document.write("<h2>Table of " + num + "</h2>");

  for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
  }





  var sub1 = prompt("Enter first subject name");
  var sub2 = prompt("Enter second subject name");
  var sub3 = prompt("Enter third subject name");

 
  var totalMarks = 100;

  
  var marks1 = +prompt("Enter obtained marks for " + sub1);
  var marks2 = +prompt("Enter obtained marks for " + sub2);
  var marks3 = +prompt("Enter obtained marks for " + sub3);


  var totalObtained = marks1 + marks2 + marks3;
  var grandTotal = totalMarks * 3;

  var perc1 = (marks1 / totalMarks) * 100;
  var perc2 = (marks2 / totalMarks) * 100;
  var perc3 = (marks3 / totalMarks) * 100;
  var finalPerc = (totalObtained / grandTotal) * 100;

 
  document.write("<table border='1' cellspacing='0' cellpadding='10'>");
  document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

  document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + marks1 + "</td><td>" + perc1.toFixed(0) + "%</td></tr>");
  document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + marks2 + "</td><td>" + perc2.toFixed(0) + "%</td></tr>");
  document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + marks3 + "</td><td>" + perc3.toFixed(0) + "%</td></tr>");

  document.write("<tr><th></th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + finalPerc.toFixed(0) + "%</th></tr>");
  document.write("</table>");

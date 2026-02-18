const codingQuiz = [
    {
        question: "Which of the following is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        answer: "All of the above"
    },
    {
        question: "How do you write an arrow function in JavaScript?",
        options: ["function() => {}", "() => {}", "function => {}", "=> function() {}"],
        answer: "() => {}"
    },
    {
        question: "Which function is used to convert a string to an integer in JavaScript?",
        options: ["parseInt()", "parseFloat()", "Number()", "toInt()"],
        answer: "parseInt()"
    },
    {
        question: "Which array method is used to remove the last element from an array?",
        options: ["pop()", "push()", "shift()", "splice()"],
        answer: "pop()"
    },
    {
        question: "What will `console.log(typeof [])` output?",
        options: ["object", "array", "undefined", "null"],
        answer: "object"
    },
    {
        question: "How do you check if a variable is an array in JavaScript?",
        options: ["typeof variable === 'array'", "Array.isArray(variable)", "variable instanceof Array", "Both B and C"],
        answer: "Both B and C"
    },
    {
        question: "Which keyword is used to define an asynchronous function in JavaScript?",
        options: ["async", "await", "promise", "setTimeout"],
        answer: "async"
    },
    {
        question: "Which method is used to merge two arrays in JavaScript?",
        options: ["concat()", "merge()", "pushArray()", "append()"],
        answer: "concat()"
    },
    {
        question: "What will `console.log(0.1 + 0.2 === 0.3)` output?",
        options: ["true", "false", "undefined", "NaN"],
        answer: "false"
    },
    {
        question: "Which loop is best for iterating over object properties?",
        options: ["for loop", "forEach()", "for...in", "for...of"],
        answer: "for...in"
    },
    {
        question: "Which JavaScript method is used to delay execution of a function?",
        options: ["setTimeout()", "setInterval()", "delay()", "wait()"],
        answer: "setTimeout()"
    },
    {
        question: "Which symbol is used for the ternary operator in JavaScript?",
        options: ["?", ":", "??", "!"],
        answer: "?"
    },
    {
        question: "How do you declare a class in JavaScript?",
        options: ["class MyClass {}", "new Class MyClass {}", "define class MyClass {}", "function MyClass() {}"],
        answer: "class MyClass {}"
    },
    {
        question: "Which method is used to convert a JSON string into an object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "parse.JSON()"],
        answer: "JSON.parse()"
    },
    {
        question: "What does `Promise.all()` do?",
        options: ["Waits for all promises to resolve", "Returns the first resolved promise", "Runs promises sequentially", "Rejects immediately if one promise fails"],
        answer: "Waits for all promises to resolve"
    },
    {
        question: "How do you prevent an event from bubbling up the DOM tree?",
        options: ["event.stopPropagation()", "event.preventDefault()", "event.cancel()", "event.stop()"],
        answer: "event.stopPropagation()"
    },
    {
        question: "Which event is triggered when an input field loses focus?",
        options: ["onchange", "onfocus", "onblur", "oninput"],
        answer: "onblur"
    },
    {
        question: "What does the `this` keyword refer to inside a method of an object?",
        options: ["The global object", "The object itself", "Undefined", "The window object"],
        answer: "The object itself"
    },
    {
        question: "Which operator is used for optional chaining in JavaScript?",
        options: [".?", "??", "?.", "?."],
        answer: "?."
    },
    {
        question: "Which JavaScript engine is used in Google Chrome?",
        options: ["SpiderMonkey", "Chakra", "V8", "JavaScriptCore"],
        answer: "V8"
    }
];

 function RandomQuestion(){
    // const data=new Set ()
    // while(data.size!=5)
    // {
    //    const index=Math.floor(Math.random()*20)
    //    data.add(codingQuiz[index])
    // }

    // // convert set into array
    // return [...data];

    // randmly sort karenge


    // O(Ologn)
    // codingQuiz.sort(()=>Math.random()-0.5)

    // return codingQuiz.slice(0,5);

    const arr=[];
   const length= codingQuiz.length

   for(let i=0;i<5;i++)
   {
      const index=Math.floor(Math.random()*length)
      arr.push(codingQuiz[index])

    //   swap
    [codingQuiz[index],codingQuiz[length-1]] =  [codingQuiz[length-1],codingQuiz[index]]

    // length--;

   }

   return arr;


 }

//  select the form and insert all element

const form=document.querySelector('form')

const problem=RandomQuestion();

const result={}
// key value pair
 

problem.forEach((obj,index)=>{
  
    const div_element=document.createElement('div')

    div_element.className='question'

    result[`q${index+1}`]=obj['answer'];
    
    const para=document.createElement('p')

    para.textContent=`${index+1}.${obj['question']}`
    div_element.appendChild(para);


    // create 4 options
    obj['options'].forEach((data)=>{

    const label=document.createElement('label')
    const input=document.createElement('input')
    input.type="radio"
    input.name=`q${index+1}`;
    input.value=data;
    label.appendChild(input)
    label.appendChild(document.createTextNode(data))
    div_element.appendChild(label)
    div_element.appendChild(document.createElement('br'))

  })

  form.appendChild(div_element);

})

const button=document.createElement('button')
button.type='submit'
button.className="submit-btn"
button.textContent="Submit"
form.appendChild(button);

// cheak answer

 
 
 form.addEventListener('submit',(event)=>{
 
     event.preventDefault()
 
    const data=new FormData(form);
    const answer=Array.from(data.values())
    console.log(answer)
 
    
 
    let final=0;
    for(let [key,value] of data.entries())
    {
       if(value===result[key])
          final++;
    }
 
    // console.log(final);
 
    const out=document.getElementById('out')
    out.innerText = `${final} out of 5 is correct`
    document.getElementById('head').append(out)
 
 
 
 })





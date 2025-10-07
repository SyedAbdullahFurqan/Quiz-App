let quesstion = [
  {
    question: "which i largest animal",
    answer: [
      { text: "shark", correct: false },
      { text: "animal", correct: false },
      { text: "lions", correct: false },
      { text: "dolphine", correct: true },
    ],
  },
  {
    question: "which is small content",
    answer: [
      { text: "asion", correct: false },
      { text: "europe", correct: false },
      { text: "uk", correct: false },
      { text: "china", correct: true },
    ],
  },
  {
    question: "what is full form of cpu",
    answer: [
      { text: "cental processs unit", correct: false },
      { text: "usb", correct: false },
      { text: "cental processsing untit", correct: false },
      { text: "central processing unit", correct: true },
    ],
  },
];

let inde = 0;
let score = 0;
let data = quesstion[inde].question;
let datas = quesstion[inde]
console.log(datas)
let btn = document.querySelectorAll(".btn1");
let btn2 = document.querySelector(".btn2");
let btn3 = document.querySelector(".btn3");
let opt = document.querySelector(".q1");
let answerbtn = document.querySelector(".btn");
let onexts = document.querySelector(".net");

function start() {
  inde = 0; // Reset the index to the beginning
  score = 0; // Reset the score

  onexts.innerHTML = "Next";
  cnt(); // Start the quiz
}

let cnt = () => {
  reset1();
  let data = quesstion[inde];
  let dataqn = inde + 1;

  opt.innerHTML = dataqn + "." + data.question;
  quesstion[inde].answer.forEach((element) => {
    console.log(element);
    let opts = document.createElement("button");
    opts.innerHTML = element.text;

    answerbtn.appendChild(opts);

    if (element.correct) {
      opts.dataset.correct = element.correct;
    }

    opts.addEventListener("click", select);

    console.log(opts);
  });
};

console.log(quesstion);

function select(l) {
  let selectbtn = l.target;
  let correct = selectbtn.dataset.correct == "true";
  if (correct) {
    selectbtn.classList.add("correct");
    score++;
  } else {
    selectbtn.classList.add("incorrect");
  }
  Array.from(answerbtn.children).forEach((aa) => {
    if (aa.dataset.correct == "true") {
      aa.classList.add("correct");
    }
    aa.disabled = true;
  });

  onexts.style.display = "block";
}

function reset1() {
  onexts.style.display = "none";
  while (answerbtn.firstElementChild) {
    answerbtn.removeChild(answerbtn.firstElementChild);
  }
}

function scores() {
  reset1();
  opt.innerHTML = ` Your match score is ${score} / ${quesstion.length}`;
  onexts.innerHTML = " Play again";
  onexts.style.display = "block";
}

onexts.addEventListener("click", () => {
  if (inde < quesstion.length) {
    handle();
  } else {
    start();
  }
});

function handle() {
  inde++;
  if (inde < quesstion.length) {
    cnt();
  } else {
    scores();
  }
}

start();

// starting to learning classs object
// classes can be intialized using class and its name
//c
// clases is like blue print of car where object is made on the basiss of class and function and method is defined in class
//where we construct the common thing used in classs for car designd like color model
// constructor is called when we assign class  for object

// we also give arrguement to constructor through class()method and used in consstructor

// this keyword is used in constructor for defined the same parameter name different to another means 
//  this keyword say that class 

// super key word used when we tak same constructor and parameter
// inheritc

class ka {
  constructor(name, color) {
    this.name = name;
    this.color = color;
  }

  sa() {
    console.log("hello furqan");
  }
  eat(s) {
    console.log("i eat biryani" + s);
  }
}

class ka1 extends ka {
  constructor(name, color) {
    super(name, color);
  }
  eatt(d) {
    console.log(" part 2" + d);
  }
}

let obj = new ka1("furqan", "red");

let obj1 = new ka1("ali", "blue");

console.log(obj);

console.log(obj.eat(" tomoorwow"));

/*

function load(src,hell1,err1) {
  let script=document.createElement("script")

script.src=src;
script.onload=function () {
  console.log("load 23 "+ src)
hell1(null,src)
}
  script.onerror=()=>{

err1( src)
  }
  document.body.appendChild(script)
}
function err(src){
console.log("eroor occur" + src)
}
function hell (null1,src) {
  setTimeout(() => {
    console.log("hi "+ null1)
  }, 3000);

 
}

load("https://cdn.jsdelivr.net/npm/@popperjs/core@2.9.2/dist/umd/popper.min.js",hell,err)


let onloads=(srcs)=>{
  return new Promise((resolve,reject)=>{
let scipts=document.createElement("script") 
scipts.src=srcs;
document.body.appendChild(scipts)

scipts.onload=()=>{
  resolve("complete")
}

scipts.onerror=()=>{
  reject("error")
}
  })
  
}


 let p3= onloads("https://cdn.jsdelivr.net/npm/@popperjs/core@2.9.2/dist/umd/popper.min.js")

p3.then((resolve1)=>{
console.log(resolve1)
}).catch((erosa)=>{
console.log(erosa)
})

let promse1=new Promise((resolve, reject) => {
console.log("wait")
setTimeout(() => {
 
 let s= Math.random()
 console.log("processing")
  if (s>0.4) {
    
    resolve("full filed")
  }else{
    reject("not full filled")
  }

}, 3000);
})
console.log(promse1)



promse1.then((reject)=>{
  
  console.log(reject)
}).catch((reject)=>{
console.log(reject)
})




function sum(a,b){
console.log( a  + "sum is" +" "+ ( a + b) )
}



  function sum2(c,f) {
  sum(c,f)
}


sum2(2,4)


*/

function data3(daa) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data8id " + daa);
      resolve("succes");
    }, 3000);
  });
}
let s = data3(13);
console.log(s);
s.then((d) => {
  console.log(d);
  console.log(s);
});

function dad() {
  return new Promise((res, rej) => {
    console.log("fetching data");

    setTimeout(() => {
      console.log("first prom");
      res(3);
    }, 3000);
  });
} /*
function dad1() {
 return new Promise ((res1,rej)=>{
  console.log("fetching data2")

  setTimeout(() => {
    console.log("secon  prom2")
    res1(5)
  }, 3000);

 })
}


let p2=dad()
let p3=dad1()

Promise.all([p2,p3]).then((ds)=>{
  console.log(ds)
}).catch((es)=>{
  console.log(es)
})

let fd=dad()
fd.then((s)=>{
console.log(s)
let fdss=dad1()
fdss.then((sdd)=>{
console.log(sdd)
})
})*/

function getdata(dtada) {
  return new Promise((rest, reje) => {
    setTimeout(() => {
      console.log("data " + dtada);
      rest("succes data");
    }, 3000);
  });
}
/*
 let ds=getdata(2)

 ds.then((dads)=>{
return getdata(3).then((dads)=>{
  getdata(4).then((ds)=>{
console.log(ds)
  })
})

})



async function gaol(a) {
  console.log("wait for data 1");
  await getdata(1).then((dfs) => {
    console.log(dfs);
  });
  console.log("wait for data 2");
  await getdata(2);
  console.log("wait for data 3");
  await getdata(3);
  console.log("wait for data 4");
  await getdata(4);
  console.log("the end");
}
gaol("sdd")







function dad1() {
  return new Promise ((res1,rej)=>{
    
   console.log("fetching data2")
 
   setTimeout(() => {
     console.log("secon  prom2")
     res1(5)
   }, 3000);
 
  })
 }
 
 let o=0;
 let p2=dad()
 let p3=dad1()

 Promise.all([p2,p3]).then((ds)=>{
for (const i in ds) {
o+=ds[i]
}
console.log(o)
}).catch((es)=>{
   console.log(es)
 })






let x=fetch("https://jsonplaceholder.typicode.com/posts")

x.then((sd)=>{
  return sd.json()
}).then((result)=>{
  for (const key in result) {
    console.log(result[key].user)
   }
  console.log(result)

})
*/





const arr = [
  {id: 2, name: 'Ahmed'},
  {id: 3, name: 'Raza'},
  {id: 1, name: 'Ali'},
]
console.log("Before===>",arr);
const resetIds = arr.map((el)=>{
  const element = {...el}
  element.id = 0;
  return element
});
/*
[
{id: 0, name: 'Ahmed'},
{id: 0, name: 'Raza'},
{id: 0, name: 'Ali'},
]*/

const updatedArr = arr.map((el,i)=>{
  const element = {...el}
  element.id = i+1;
  return element
});
/*
[
{id: 1, name: 'Ahmed'},
{id: 2, name: 'Raza'},
{id: 3, name: 'Ali'},
]*/
console.log("After===>",updatedArr);






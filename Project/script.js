// function abcd() {
//   console.log("Hello after 2 seconds.");
// }

// setTimeout(abcd, 5000);

// function funt() {
//   console.log("hello");
// }
// setTimeout(funt, 2000);

// let user = prompt("Enter your nam: ");
// let btn = document.querySelector("button");
// let h1 = document.querySelector("h1");
// let span = document.querySelector("h1 span");

// btn.addEventListener("click", function () {
//   h1.textContent = "Changing User...";
//   setTimeout(function () {
//     h1.textContent = `I'm ${user}`
//   }, 2000);
// });

// setInterval - controlled loop
// let time = 0;
// setInterval(function() {
//   time++;
//   console.log(time);
// }, 1000)

// let a = 0;

// let int = setInterval(() => {
//   a++;
//   console.log(a);
// }, 100);

// // setTimeout(() => {
// //   clearInterval(int);
// // }, 5000)

// let btn = document.querySelector("button");
// btn.addEventListener("click", function() {
//   clearInterval(int);
// })

function loader() {
  let inner = document.querySelector(".inner");
  let h1 = document.querySelector(".card .bottom h1");
  let btn = document.querySelector(".card button");

  btn.addEventListener("click", function () {
    btn.style.pointerEvents = "none";

    let num = 50 + Math.floor(Math.random()*50);

    let a = 0;
    let int = setInterval(function () {
      a++;
      h1.textContent = a + "%";
      inner.style.width = a + "%";
    }, num);

    setTimeout(() => {
      clearInterval(int);
    }, num*100);

    setTimeout(() => {
      let p = document.querySelector("#order");
      p.removeAttribute("hidden");
    }, (num*100)+400);
  });
}

function animation() {
  var tl = gsap.timeline();

  tl.to(".card", {
    y: "100vh",
    scale: 0.6,
    duration: 0,
  });

  tl.to(".card", {
    y: "0vh",
    duration: 1,
    delay: 1,
  });

  tl.to(".card", {
    rotate: 360,
    scale: 1,
    duration: 0.8,
    delay: 0.1,
  });
}

function init() {
  loader();
  animation();
}

init();

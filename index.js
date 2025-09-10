document.getElementById("field").addEventListener("click", function (event) {
    const ball = document.getElementById("ball");
    
    const fieldRect = this.getBoundingClientRect();
    const ballSize = 100;
    
    let x = event.clientX - fieldRect.left - ballSize / 2;
    let y = event.clientY - fieldRect.top - ballSize / 2;

    x = Math.max(0, Math.min(x, fieldRect.width - ballSize));
    y = Math.max(0, Math.min(y, fieldRect.height - ballSize));

    ball.style.transform = `translate(${x}px, ${y}px)`;
});

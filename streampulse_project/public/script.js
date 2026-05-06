async function loadContent() {
    const plan = document.getElementById("plan").value;
    const res = await fetch(`/content?plan=${plan}`);
    const data = await res.json();

    const list = document.getElementById("videos");
    list.innerHTML = "";

    data.content.forEach(video => {
        const li = document.createElement("li");
        li.innerText = video;
        list.appendChild(li);
    });
}

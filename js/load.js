document.addEventListener("DOMContentLoaded", function () {
    fetch('sidebar.html')
        .then(res => res.text())
        .then(data => {
            document.getElementById('sidebar-container').innerHTML = data;
        })
        .catch(err => console.error(err));
});
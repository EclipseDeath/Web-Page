function openClass(name, color) {
    
    document.getElementById('dashboard').classList.add('hidden');
    
    
    const classView = document.getElementById('classView');
    classView.classList.remove('hidden');
    
    
    document.getElementById('classTitle').innerText = name;
    document.getElementById('classHeader').style.backgroundColor = color;
}


function goBack() {
    
    document.getElementById('classView').classList.add('hidden');
    
    document.getElementById('dashboard').classList.remove('hidden');
}
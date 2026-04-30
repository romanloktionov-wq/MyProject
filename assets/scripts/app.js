class DOMHelper {
  static addElement(movie) {
      const destination = document.getElementById('movie-list');
      const element = document.createElement('li');
      element.className = 'movie-element';
      element.innerHTML = `
          <div class="movie-element__image">
              <img src="${movie.image}" alt="${movie.title}">
          </div>
          <div class="movie-element__info">
              <h2>${movie.title}</h2>
              <p>Rating: ${movie.rating}/5 stars</p>
          </div>
      `;
      element.addEventListener('click', () => {
        element.remove();
        ModalWindow.removeElementFromPage(movie.id)
    });
      destination.append(element);
  }
  
}
class ModalWindow{
     movies = [];
    constructor(){
    this.AddHandlerButton();
    this.CancelHandlerButton();
    }
    AddHandlerButton() {
    const modalWindow = document.getElementById('add-modal');
    const addButton = modalWindow.querySelector('button:last-of-type');
    const cancelButton = modalWindow.querySelector('button:first-of-type');
    // addButton = DOMHelper.removeEventListener(addButton);
      addButton.addEventListener('click', () => {
        let userInputs = document.querySelectorAll('input');
        let title = userInputs[0].value;
        let image = userInputs[1].value;
        let rating = userInputs[2].value;
        let id = Math.random();
        if (
          title.trim() === "" ||
          image.trim() === "" ||
          rating.trim() === "" ||
          +rating < 1 ||
          +rating > 5
        ) {
          alert('Please enter valid inputs (rating between 1 and 5)');
        } else {
          const newMovie = {
            id: id,
            title: title,
            image: image,
            rating: rating
          };
  
          DOMHelper.addElement(newMovie)
          this.movies.push();
          this.clearUserInput();
          this.UpdateUI();
          cancelButton.click();
        }
      })
      
    }
    static removeElementFromPage(movieId){
      let movieIdIndex = this.movies.findIndex(movie => movie.id == movieId);
      this.movies.splice(movieIdIndex, 1);
      let parentElement = document.querySelector('movie-list');
      parentElement.children[movieIdIndex].remove();
    }
    UpdateUI(){
        const section = document.getElementById('entry-text')
        if(this.movies.length == 0){
            section.style.display = 'block'
        }else{
            section.style.display = 'none'
        }
    }
    clearUserInput(){
        let userInputs = document.querySelectorAll('input')
        for(let userInput of userInputs){
            userInput.value = ''
        }
    }
    CancelHandlerButton(){
        const backdrop = document.getElementById('backdrop')
        const modalWindow = document.getElementById('add-modal')
        const cancelButton = modalWindow.querySelector('button:first-of-type')
        cancelButton.addEventListener('click', () =>{
            modalWindow.classList.remove('visible');
            backdrop.classList.remove('visible');
            this.clearUserInput();
        })
        backdrop.addEventListener('click', () => {
            modalWindow.classList.remove('visible');
            backdrop.classList.remove('visible');
            this.clearUserInput();
        })
    }
}
class toggleMenu{
    constructor(){
        this.toggleModal()
    }
    toggleModal(){
    const button = document.querySelector('header button')
    const modalWindow = document.getElementById('add-modal')
    const backdrop = document.getElementById('backdrop')
    button.addEventListener('click', () => {
        modalWindow.classList.toggle('visible');
        backdrop.classList.toggle('visible')
    })
   }
   
  
}
class App{
    static Init(){
    const toggleMenuInstance = new toggleMenu();
    const modalWindow = new ModalWindow();
    }
}
App.Init()
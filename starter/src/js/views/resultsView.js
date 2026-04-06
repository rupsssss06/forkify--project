import View from './view.js';
import previewView from './previewView.js';
import icons from 'url:../../img/icons.svg';
class ResultsView extends View {
    _parentEl = document.querySelector('.results');
  
  _errorMsg='No recipe found for your query! Please try again:)';
  _msg;
  _generateMarkup() {
    console.log(this._data);
     return this._data
  .map(result => {
    previewView._data = result;
    return previewView._generateMarkup();
  })
  .join('');
    }
   
 
}
export default new ResultsView();

import * as model from './model.js';

import recipeView from './views/recipeView.js';
import searchView from './views/searchView.js';
import resultsView from './views/resultsView.js';
import paginationView from './views/paginationView.js';
import bookmarksView from './views/bookmarksView.js';
import addRecipeView from './views/addRecipeView.js';
import { MODAL_CLOSE_SEC } from './config.js';
import 'core-js/stable';

import 'regenerator-runtime/runtime';
if (module.hot) {
  module.hot.accept();
}

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////

const controlRecipe = async function () {
  try {
    const id = window.location.hash.slice(1);

    if (!id) return;
    recipeView.renderSpinner();

    //update result view to mark selected search result:
    resultsView.update(model.getSearchResultsPage());

    //Updating Bookmarks view
    bookmarksView.update(model.state.bookmarks);

    //Loading Recipe:
    await model.loadRecipe(id);
    const { recipe } = model.state;

    //Rendering Recipe:
    recipeView.render(model.state.recipe);
  } catch (err) {
    recipeView.renderError();
  }
};
const controlSearchResults = async function () {
  try {
    resultsView.renderSpinner();

    //Get Search query
    const query = searchView.getQuery();
    if (!query) return;
    //Load search results
    await model.loadSearchResults(query);
    //Render  results

    // resultsView.render(model.state.search.results);
    resultsView.render(model.getSearchResultsPage());

    //Render Initial pagination button:

    paginationView.render(model.state.search);
  } catch (err) {
    console.log(err);
  }
};

const controlPaginaton = function (goToPage) {
  model.state.search.page = goToPage;
  //1. Render New Results:
  resultsView.render(model.getSearchResultsPage(goToPage));

  //2.Render New Pagination Buttons:
  paginationView.render(model.state.search);
};

const controlServings = function (newSevings) {
  //Update the recipe servings in state
  model.updateServings(newSevings);

  //Update the recivers view
  // recipeView.render(model.state.recipe);
  recipeView.update(model.state.recipe);
};

const controlAddBookmark = function () {
  //Add or Remove Bookmark
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
  //Update recipeView
  recipeView.update(model.state.recipe);

  //Render bookmarks:
  bookmarksView.render(model.state.bookmarks);
};

const controlBookmarks = function () {
  bookmarksView.render(model.state.bookmarks);
};

const controlAddRecipe = async function (newRecipe) {
  try {
    console.log(model.state.recipe);
    //Show loading Spinner
    recipeView.renderSpinner();

    //Upload the new recipe data:
    await model.uploadRecipe(newRecipe);
    console.log(model.state.recipe);

    //Render recipe
    recipeView.render(model.state.recipe);
    //Success Message:
    addRecipeView.renderMessage();

    //Bookmark view
     bookmarksView.render(model.state.bookmarks);

     //change id in url
     window.history.pushState(null,'',`#${model.state.recipe.id}`)
    //close form window
    setTimeout(function () {
      addRecipeView._toggleWindow();
    }, MODAL_CLOSE_SEC * 1000);
   
  } catch (err) {
    console.error('😒😒😒', err);
    addRecipeView.renderError(err.message);
  }
};
const newFeature=function (){
 console.log('Welocme to the Application');
};
const init = function () {
  bookmarksView.addHandlerRender(controlBookmarks);
  recipeView.addHandlerRender(controlRecipe);
  recipeView.addHandlerUpdateServings(controlServings);
  recipeView.addHandlerBookmark(controlAddBookmark);
  searchView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPaginaton);
  addRecipeView._addHandlerUpload(controlAddRecipe);
  newFeature();
  
};
init();

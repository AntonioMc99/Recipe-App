Right now the app isn’t launching properly and the setup is confusing: I get errors when running npm start, I’m not sure my file structure and imports are correct, routing isn’t switching pages as expected, and some API fetches are failing. I have created the required file structure, built the useFetch and useLocalStorage hooks, set up the Favorites Context API, created all page components, added basic inline styling, and integrated TheMealDB API. What still isn’t working is the app’s compilation/launch page to page navigation, a few API endpoints, and error handling in some components.


The most challenging part was getting routing to work without React Router manual page switching in App.jsx kept tripping me up. I chose inline CSS to keep everything in one place for easier debugging, and I simplified the RecipeCArd component because it was getting too long and complex. Along the way I learned how powerful custom hooks can be and how useful the Context API is for shared state, but I definitely need more practice with organizing components and tightening up error handling. Next, I need help debugging the startup errors and getting navigation to work properly.






https://www.themealdb.com/api.php

https://react.dev/learn/build-a-react-app-from-scratch

https://reactrouter.com/

https://vite.dev/guide/

https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API







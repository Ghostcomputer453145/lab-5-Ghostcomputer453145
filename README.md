# WEB102 Lab 5 – *Crypto Hustle*

Submitted by: **Yumin Jang**  
Z Number: **Z23655899**

**Crypto Hustle** is a cryptocurrency dashboard built with React that displays a list of popular cryptocurrencies along with their icons, names, and live prices in US dollars. The application allows users to search for specific coins and also includes a side panel that displays the latest cryptocurrency news articles.

Time spent: **17** hours spent in total

## Required Features

The following **required** functionality is completed:

* [X] User can view a list of at least 30 cryptocurrencies, including the image, name, and price of the coin in US dollars
* [X] User can search for a specific coin in the list of cryptocurrencies by symbol


## Stretch Features

The following **stretch** functionality is implemented:

* [X] User can view a list of cryptocurrency news articles on a separate pane in the page  

## Video Walkthrough

Here's a walkthrough of the fully completed Timetabled calendar:

<img src="crypto.gif" title="Video Walkthrough" alt="Video Walkthrough" />

GIF created with **Snipping Tool**

## What I've done and learned

This lab focused on building a dynamic cryptocurrency dashboard using React and external APIs. I implemented functionality to fetch and display cryptocurrency data, including icons, names, and real-time prices in US dollars. I also added a search feature that allows users to filter the list of cryptocurrencies by symbol. In addition to the required features, I implemented a stretch feature that displays cryptocurrency news articles in a side panel using a separate API request. Through this project, I learned how to work with asynchronous API calls using fetch and useEffect, manage component state with useState, and structure React applications using reusable components. One of the main challenges was properly handling the API data and rendering it dynamically while keeping the interface organized and responsive.

## License

    Copyright 2026 Yumin Jang

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

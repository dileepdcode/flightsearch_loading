# Flight loader

Open index.html for continuous play. Tap or click anywhere in the sky to climb. Press and hold with a finger, mouse or Space key to stay above the clouds. Releasing lets the plane return to cruise. A bump lasts about 0.6 seconds. The effect is stylized. The score has no influence on search.

Open integration.html to simulate a response at any moment, then replay. The times are fictional. Both pages work with local assets and have no dependencies or network requests.

## Website

Load flight-loader.js once with a script tag. Give the parent a definite height, ideally the available screen height. The custom element fills it and removes its animation frame, keyboard listener and resize observer when disconnected.

    <script src="/flight-loader.js"></script>
    <main id="search" style="height:100dvh"></main>

    async function runSearch(query, signal) {
      const area = document.querySelector('#search')
      const loader = document.createElement('flight-loader')
      loader.setAttribute('origin', query.originCode)
      loader.setAttribute('from-city', query.originCity)
      loader.setAttribute('destination', query.destinationCode)
      loader.setAttribute('to-city', query.destinationCity)
      area.replaceChildren(loader)
      try {
        const flights = await yourFlightSearch(query, {signal})
        if (loader.isConnected && !signal.aborted) showResults(flights)
      } catch (error) {
        if (loader.isConnected && !signal.aborted) showSearchError(error)
      } finally {
        loader.remove()
      }
    }

Supply your search, results and error handlers. Pass an AbortController signal and abort when navigating away or replacing a search. Keep Back or Cancel available outside the play surface. Set route attributes before insertion. The optional keyboard attribute enables Space when the document body has focus. Focused buttons also support standard keyboard activation. Reduced motion starts paused.

For React, import the script once in a browser-only entry point. Render the element conditionally while your existing search is pending.

    {loading && <flight-loader origin="BLR" from-city="Bengaluru"
      destination="MEL" to-city="Melbourne" />}

## Mobile apps

Bundle index.html and flight-loader.js together in app assets. Present the local HTML in a JavaScript-enabled WebView only during the native search. For Android use WebViewAssetLoader and for iOS use WKWebView.loadFileURL with read access to the asset directory. For a changing route, set attributes on a new element before mounting, using safely serialized native data. Keep booking credentials and search calls in the host app. Remove the WebView on success, error or cancellation. Test on physical devices before shipping.

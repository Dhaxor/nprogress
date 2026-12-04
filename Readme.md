NProgress
=========

[![CI](https://github.com/Dhaxor/nprogress/actions/workflows/ci.yml/badge.svg)](https://github.com/Dhaxor/nprogress/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/nprogress.png)](https://npmjs.org/package/nprogress "View this project on npm")
[![jsDelivr Hits](https://data.jsdelivr.com/v1/package/npm/nprogress/badge?style=rounded)](https://www.jsdelivr.com/package/npm/nprogress)

> Minimalist progress bar

Slim progress bars for Ajax'y applications. Inspired by Google, YouTube, and
Medium.

> **Maintained fork notice** — the original
> [rstacruz/nprogress](https://github.com/rstacruz/nprogress) has been
> unmaintained since 2020 (the `nprogress` package on npm is frozen at
> `0.2.0`, published in 2015). This is a community-maintained fork: same
> zero-dependency, drop-in API, plus long-requested fixes and features.
> **All credit for the original library goes to
> [Rico Sta. Cruz](https://github.com/rstacruz).** Bug reports and pull
> requests are welcome [here](https://github.com/Dhaxor/nprogress/issues).

Installation
------------

Add [nprogress.js] and [nprogress.css] to your project.

```html
<script src='nprogress.js'></script>
<link rel='stylesheet' href='nprogress.css'/>
```

NProgress is available via [npm].

    $ npm install --save nprogress

> **Using this fork:** the `nprogress` name on npm is owned by the original
> author, so this maintained fork is installed straight from GitHub:

    $ npm install --save Dhaxor/nprogress

Also available via the [jsDelivr] CDN:

- https://cdn.jsdelivr.net/gh/Dhaxor/nprogress/nprogress.js
- https://cdn.jsdelivr.net/gh/Dhaxor/nprogress/nprogress.css

[npm]: https://www.npmjs.org/package/nprogress
[jsDelivr]: https://www.jsdelivr.com/

### TypeScript

This fork bundles its own type definitions (`nprogress.d.ts`), so no
`@types/nprogress` package is needed.

~~~ ts
import NProgress from 'nprogress';
~~~

Basic usage
-----------

Simply call `start()` and `done()` to control the progress bar.

~~~ js
NProgress.start();
NProgress.done();
~~~

### Turbolinks (version 5+)
Ensure you're using Turbolinks 5+, and use 
this: (explained [here](https://github.com/rstacruz/nprogress/issues/8#issuecomment-239107109))

~~~ js
$(document).on('turbolinks:click', function() {
  NProgress.start();
});
$(document).on('turbolinks:render', function() {
  NProgress.done();
  NProgress.remove();
});
~~~

### Turbolinks (version 3 and below)
Ensure you're using Turbolinks 1.3.0+, and use 
this: (explained [here](https://github.com/rstacruz/nprogress/issues/8#issuecomment-23010560))

~~~ js
$(document).on('page:fetch',   function() { NProgress.start(); });
$(document).on('page:change',  function() { NProgress.done(); });
$(document).on('page:restore', function() { NProgress.remove(); });
~~~

### Pjax
Try this: (explained [here](https://github.com/rstacruz/nprogress/issues/22#issuecomment-36540472))

~~~ js
$(document).on('pjax:start', function() { NProgress.start(); });
$(document).on('pjax:end',   function() { NProgress.done();  });
~~~

Ideas
-----

 * Add progress to your Ajax calls! Bind it to the jQuery `ajaxStart` and
 `ajaxStop` events.

 * Make a fancy loading bar even without Turbolinks/Pjax! Bind it to
 `$(document).ready` and `$(window).load`.

Advanced usage
--------------

__Percentages:__ To set a progress percentage, call `.set(n)`, where *n* is a
number between `0..1`.

~~~ js
NProgress.set(0.0);     // Sorta same as .start()
NProgress.set(0.4);
NProgress.set(1.0);     // Sorta same as .done()
~~~

__Incrementing:__ To increment the progress bar, just use `.inc()`. This
increments it with a random amount. This will never get to 100%: use it for
every image load (or similar).

~~~ js
NProgress.inc();
~~~

If you want to increment by a specific value, you can pass that as a parameter:

~~~ js
NProgress.inc(0.2);    // This will get the current status value and adds 0.2 until status is 0.994
~~~

__Force-done:__ By passing `true` to `done()`, it will show the progress bar
even if it's not being shown. (The default behavior is that *.done()* will not
    do anything if *.start()* isn't called)

~~~ js
NProgress.done(true);
~~~

__Get the status value:__ To get the status value, use `.status`

Configuration
-------------

#### `minimum`
Changes the minimum percentage used upon starting. (default: `0.08`)

~~~ js
NProgress.configure({ minimum: 0.1 });
~~~

#### `template`
You can change the markup using `template`. To keep the progress
bar working, keep an element with `role='bar'` in there. See the [default template]
for reference.

~~~ js
NProgress.configure({
  template: "<div class='....'>...</div>"
});
~~~

#### `easing` and `speed`
Adjust animation settings using *easing* (a CSS easing string)
and *speed* (in ms). (default: `linear` and `200`)

~~~ js
NProgress.configure({ easing: 'ease', speed: 500 });
~~~

#### `trickle`
Turn off the automatic incrementing behavior by setting this to `false`. (default: `true`)

~~~ js
NProgress.configure({ trickle: false });
~~~

#### `trickleSpeed`
Adjust how often to trickle/increment, in ms.

~~~ js
NProgress.configure({ trickleSpeed: 200 });
~~~

#### `showSpinner`
Turn off loading spinner by setting it to false. (default: `true`)

~~~ js
NProgress.configure({ showSpinner: false });
~~~

#### `parent`
specify this to change the parent container. (default: `body`)

~~~ js
NProgress.configure({ parent: '#container' });
~~~

#### `delay`
Waits this many milliseconds before showing the bar. If `done()` is called
within the delay, the bar is never shown at all — handy for avoiding a
flash of the bar on fast loads. (default: `0`)

~~~ js
NProgress.configure({ delay: 200 }); // don't flash the bar for fast loads
~~~

#### `rtl`
Animates the bar right-to-left, for right-to-left (RTL) languages.
(default: `false`)

~~~ js
NProgress.configure({ rtl: true });
~~~

Customization
-------------

Just edit `nprogress.css` to your liking. Tip: you probably only want to find
and replace occurrences of `#29d`.

The included CSS file is pretty minimal... in fact, feel free to scrap it and
make your own!

Resources
---------

 * [New UI Pattern: Website Loading Bars](http://www.usabilitypost.com/2013/08/19/new-ui-pattern-website-loading-bars/) (usabilitypost.com)

Support
-------

__Bugs and requests for this fork__: submit them through this fork's
[issues tracker](https://github.com/Dhaxor/nprogress/issues).<br>
[![Issues](https://img.shields.io/github/issues/Dhaxor/nprogress.svg)](https://github.com/Dhaxor/nprogress/issues)

__Questions__: ask them at StackOverflow with the tag *nprogress*.<br>
[![StackOverflow](https://img.shields.io/badge/stackoverflow-nprogress-brightgreen.svg)](http://stackoverflow.com/questions/tagged/nprogress)

[default template]: https://github.com/rstacruz/nprogress/blob/master/nprogress.js#L31
[Turbolinks]: https://github.com/rails/turbolinks
[nprogress.js]: http://ricostacruz.com/nprogress/nprogress.js
[nprogress.css]: http://ricostacruz.com/nprogress/nprogress.css

Thanks
------

**NProgress** © 2013-2017, Rico Sta. Cruz. Released under the [MIT License].<br>
Authored by Rico Sta. Cruz with help from [contributors].<br>
This maintained fork: © 2026 [Dhaxor](https://github.com/Dhaxor).

> [ricostacruz.com](http://ricostacruz.com) &nbsp;&middot;&nbsp;
> GitHub [@rstacruz](https://github.com/rstacruz) &nbsp;&middot;&nbsp;
> Twitter [@rstacruz](https://twitter.com/rstacruz)

[MIT License]: http://mit-license.org/
[contributors]: http://github.com/rstacruz/nprogress/contributors

[![](https://img.shields.io/github/followers/rstacruz.svg?style=social&label=@rstacruz)](https://github.com/rstacruz) &nbsp;
[![](https://img.shields.io/twitter/follow/rstacruz.svg?style=social&label=@rstacruz)](https://twitter.com/rstacruz)

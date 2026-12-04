/* Boot a DOM (jsdom) so the suite can run in Node. */
var JSDOM = require('jsdom').JSDOM;
var dom = new JSDOM('<!DOCTYPE html><html><head></head><body></body></html>');

global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.navigator = dom.window.navigator;

global.jQuery = global.$ = require('jquery');

var assert = require('chai').assert;
var NProgress = require('../nprogress');

describe('NProgress', function() {
  var $;

  beforeEach(function() {
    $ = global.jQuery;
    this.settings = $.extend({}, NProgress.settings);
  });

  afterEach(function() {
    NProgress.remove(); // also cancels any pending delayed start
    $('#nprogress').remove();
    $('html').attr('class', '');
    NProgress.status = null;

    // Restore settings
    $.extend(NProgress.settings, this.settings);
  });

  describe('.set()', function() {
    it('.set(0) must render', function(done) {
      NProgress.set(0);
      assert.equal($('#nprogress').length, 1);
      assert.equal($('#nprogress .bar').length, 1);
      assert.equal($('#nprogress .peg').length, 1);
      assert.equal($('#nprogress .spinner').length, 1);
      done();
    });

    it('.set(1) should appear and disappear', function(done) {
      NProgress.configure({ speed: 10 });
      NProgress.set(0).set(1);
      assert.equal($('#nprogress').length, 1);

      setTimeout(function() {
        assert.equal($('#nprogress').length, 0);
        done();
      }, 70);
    });

    it('must respect minimum', function() {
      NProgress.set(0);
      assert.equal(NProgress.status, NProgress.settings.minimum);
    });

    it('must clamp to minimum', function() {
      NProgress.set(-100);
      assert.equal(NProgress.status, NProgress.settings.minimum);
    });

    it('must clamp to maximum', function(done) {
      NProgress.configure({ speed: 10 });
      NProgress.set(456);
      assert.equal(NProgress.status, null);

      // let the fade-out finish so it doesn't leak into the next tests
      setTimeout(done, 40);
    });
  });

  // ----

  describe('.start()', function() {
    it('must render', function(done) {
      NProgress.start();
      assert.equal($('#nprogress').length, 1);
      done();
    });

    it('must respect minimum', function() {
      NProgress.start();
      assert.equal(NProgress.status, NProgress.settings.minimum);
    });

    it('must be attached to specified parent', function() {
      var test = $('<div>', {id: 'test'}).appendTo('body');
      NProgress.configure({parent: '#test'});
      NProgress.start();
      assert.isTrue($('#nprogress').parent().is(test));
      assert.isTrue($(NProgress.settings.parent).hasClass('nprogress-custom-parent'));
    });
  });

  // ----

  describe('.done()', function() {
    it('must not render without start', function(done) {
      NProgress.done();
      assert.equal($('#nprogress').length, 0);
      done();
    });

    it('.done(true) must render', function(done) {
      NProgress.configure({ speed: 10 });
      NProgress.done(true);
      assert.equal($('#nprogress').length, 1);

      // let the fade-out finish so it doesn't leak into the next tests
      setTimeout(function() {
        assert.equal($('#nprogress').length, 0);
        done();
      }, 50);
    });
  });

  // ----

  describe('.remove()', function() {
    it('should be removed from the parent', function(done) {
      NProgress.configure({ speed: 10 });
      NProgress.set(1);
      NProgress.remove();

      var parent = $(NProgress.settings.parent);
      assert.isFalse(parent.hasClass('nprogress-custom-parent'));
      assert.equal(parent.find('#nprogress').length, 0);

      // let the queued fade-out finish so it doesn't leak into the next tests
      setTimeout(done, 40);
    });
  });

  // ----

  describe('.inc()', function() {
    it('should render', function() {
      NProgress.inc();
      assert.equal($('#nprogress').length, 1);
    });

    it('should start with minimum', function() {
      NProgress.inc();
      assert.equal(NProgress.status, NProgress.settings.minimum);
    });

    it('should increment', function() {
      NProgress.start();
      var start = NProgress.status;

      NProgress.inc();
      assert.operator(NProgress.status, '>', start);
    });

    it('should never reach 1.0', function() {
      for (var i=0; i<100; ++i) { NProgress.inc(); }
      assert.operator(NProgress.status, '<', 1.0);
    });
  });

  // ----

  describe('.configure()', function() {
    it('should work', function() {
      NProgress.configure({ minimum: 0.5 });
      assert.equal(NProgress.settings.minimum, 0.5);
    });
  });

  // ----

  describe('.configure(showSpinner)', function() {
    it('should render spinner by default', function() {
      NProgress.start();

      assert.equal($('#nprogress .spinner').length, 1);
    });

    it('should be true by default', function() {
      assert.equal(NProgress.settings.showSpinner, true);
    });

    it('should hide (on false)', function() {
      NProgress.configure({ showSpinner: false });
      NProgress.start();

      assert.equal($('#nprogress .spinner').length, 0);
    });
  });

  // -- new in 0.3.0 --------------------------------------------------

  describe('.configure(delay)', function() {
    it('should show immediately by default (delay: 0)', function() {
      NProgress.start();
      assert.equal($('#nprogress').length, 1);
    });

    it('should not render until the delay elapses', function(done) {
      NProgress.configure({ delay: 60, trickle: false });
      NProgress.start();

      assert.equal($('#nprogress').length, 0);

      setTimeout(function() {
        assert.equal($('#nprogress').length, 1);
        done();
      }, 120);
    });

    it('should never render when done() is called within the delay', function(done) {
      NProgress.configure({ delay: 60, trickle: false, speed: 10 });
      NProgress.start();
      NProgress.done();

      assert.equal($('#nprogress').length, 0);

      setTimeout(function() {
        assert.equal($('#nprogress').length, 0);
        done();
      }, 150);
    });

    it('done(true) should still show and complete during the delay', function(done) {
      NProgress.configure({ delay: 60, trickle: false, speed: 10 });
      NProgress.start();
      NProgress.done(true);

      assert.equal($('#nprogress').length, 1);

      setTimeout(function() {
        assert.equal($('#nprogress').length, 0);
        done();
      }, 80);
    });

    it('set() should override a pending delay', function(done) {
      NProgress.configure({ delay: 60, trickle: false });
      NProgress.start();
      NProgress.set(0.5);

      assert.equal($('#nprogress').length, 1);

      setTimeout(function() {
        assert.equal(NProgress.status, 0.5);
        assert.equal($('#nprogress').length, 1);
        done();
      }, 100);
    });
  });

  // ----

  describe('.configure(rtl)', function() {
    it('should grow the bar right-to-left', function() {
      NProgress.configure({ rtl: true, positionUsing: 'margin' });
      NProgress.set(0.5);

      var bar = $('#nprogress .bar')[0];
      assert.equal(bar.style.marginRight, '50%');
      assert.equal(bar.style.marginLeft, '');
    });

    it('should default to left-to-right', function() {
      NProgress.configure({ positionUsing: 'margin' });
      NProgress.set(0.5);

      var bar = $('#nprogress .bar')[0];
      assert.equal(bar.style.marginLeft, '-50%');
      assert.equal(bar.style.marginRight, '');
    });

    it('should add the nprogress-rtl class', function() {
      NProgress.configure({ rtl: true });
      NProgress.set(0.4);
      assert.isTrue($('#nprogress').hasClass('nprogress-rtl'));
    });

    it('should update the nprogress-rtl class when the setting changes mid-render', function() {
      NProgress.configure({ rtl: false });
      NProgress.set(0.4);
      assert.isFalse($('#nprogress').hasClass('nprogress-rtl'));

      NProgress.configure({ rtl: true });
      NProgress.set(0.6);
      assert.isTrue($('#nprogress').hasClass('nprogress-rtl'));

      NProgress.configure({ rtl: false });
      NProgress.set(0.8);
      assert.isFalse($('#nprogress').hasClass('nprogress-rtl'));
    });
  });

  // ----

  describe('null safety (issue #103)', function() {
    it('should fall back to <body> when the parent selector matches nothing', function() {
      NProgress.configure({ parent: '#does-not-exist' });
      NProgress.start(); // must not throw

      assert.equal($('#nprogress').length, 1);
      assert.isTrue($('#nprogress').parent().is('body'));
    });

    it('should not crash in remove() when the parent is gone', function() {
      var host = $('<div id="gone"></div>').appendTo('body');
      NProgress.configure({ parent: '#gone' });
      NProgress.set(0.4);

      assert.isTrue(host.hasClass('nprogress-custom-parent'));

      host.remove();       // simulates an SPA unmounting the container
      NProgress.remove(); // used to throw: "className of null"
    });

    it('should not crash when a custom template lacks a bar element', function(done) {
      NProgress.configure({ template: '<div class="no-bar"></div>', speed: 10 });
      NProgress.set(0.5);    // must not throw
      NProgress.done(true);  // must not throw

      // let the fade-out finish so it doesn't leak into the next tests
      setTimeout(done, 40);
    });
  });
});

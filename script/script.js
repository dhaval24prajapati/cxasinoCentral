
var params1 = {
  max: 30,
  runout: 20,
  autostart: 5000,
  stoponend: false,
  color: '#93c',
  bg: 'none',
  thickness: 3,
  radius: 100,
  buttons: {
    playpause: '.timer12',
  },
  callbacks: {
    init: function() {
      this.$message = document.getElementById('message');
      this.$message.innerHTML = 'Timer is ready';
    },
    start: function() {
      this.$message.innerHTML = 'Having fun :)';
    },
    pause: function() {
      this.set('color', '#000');
    },
    play: function() {
      this.set('color', '#93c');
    },
    runout: function() {
      this.set('color', '#000');
    },
    end: function() {
      this.$message.innerHTML = 'Overtime?';
    },
    tick: function() {
      var state = this.getState();
      
      if (this.options.delta < 0 && state.value === -5) {
        // Make crazy timer
        this.setState({
          speed: this.options.speed /= 4,
          delta: 2,
          color: '#000',
        });
        this.$message.innerHTML = 'Ooooo';
      }
      else if (this.options.delta > 0 && state.value === 25) {
        // Get normal timer back
        this.setState({
          speed: this.options.speed *= 4,
          delta: -1,
          color: '#000',
        });
        this.$message.innerHTML = 'Having fun :)';
      }
    },
  },
},
params2 = {
  color: '#66FCF1',
  radius: 30,
  padding: 10,
  speed: 200,
  gettext: function(state) {
    // return percentage of spent time
    return Math.round(state.valuedisplay / (state.max - state.min) * 30) + '';
  },
  callbacks: {
    stop: function() {
      this.set('bg', '#000');
      animationStart();
    },
  },
},

timer2 = new DonuttyTimer('.timer13', params2)




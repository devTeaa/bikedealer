import React, { Component } from 'react';
// eslint-disable-next-line import/extensions
import bulmaCalendar from 'bulma-calendar/dist/js/bulma-calendar.min.js';

import 'bulma-calendar/dist/css/bulma-calendar.min.css';

class BulmaCalendar extends Component {
  componentDidMount() {
    this.mounted = true;

    if (this.mounted) {
      const { stateName, handleChangeProps } = this.props;

      const calendar = bulmaCalendar.attach(`#bulma-calendar-${stateName}`, {
        dateFormat: 'DD MMM YYYY',
        showFooter: false,
        showHeader: false
      });

      calendar.on('select', () => {
        calendar.target = calendar.element;
        // console.log(calendar.value());
        handleChangeProps(calendar);
      });
    }
  }

  render() {
    const { stateName } = this.props;

    return (
      <input
        type="date"
        name={`${stateName}`}
        id={`bulma-calendar-${stateName}`}
        className="input"
      />
    );
  }
}

export default BulmaCalendar;

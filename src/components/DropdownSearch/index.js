/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { Component } from 'react';

import '../../assets/css/component-dropdownsearch.css';

class DropdownSearch extends Component {
  constructor(props) {
    super(props);

    this.state = {
      filterText: null
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleClick = this.handleClick.bind(this);
  }

  componentDidMount() {
    document.addEventListener('click', this.toggleMenu);

    const dropdownInput = document.getElementById('dropdownInput');

    dropdownInput.addEventListener(
      'keydown',
      e => {
        if (e.keyCode === 13) {
          e.preventDefault();

          try {
            const { handleChangeProps } = this.props;

            const firstSpan = document.querySelectorAll('.dropdown-item')[0];
            handleChangeProps(firstSpan);
            document
              .getElementById('dropdown-menu')
              .classList.toggle('hide-dropdown');
            this.setState({
              [firstSpan.dataset.state]: firstSpan.dataset.value
            });
          } catch (ex) {
            // eslint-disable-next-line no-console
            console.log(ex);
          }
        }
      },
      false
    );
  }

  componentWillUnmount() {
    document.removeEventListener('click', this.toggleMenu, true);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleClick(e) {
    document.getElementById('dropdown-menu').classList.toggle('hide-dropdown');
    this.setState({ [e.target.dataset.state]: e.target.dataset.value });
  }

  // eslint-disable-next-line class-methods-use-this
  toggleMenu(e) {
    const { componentid } = e.target.dataset;

    if (componentid === 'DropdownSearch') {
      if (document.querySelectorAll('.dropdown-menu').length !== 0)
        document
          .getElementById('dropdown-menu')
          .classList.toggle('hide-dropdown');
      if (document.querySelectorAll('#dropdownInput').length !== 0)
        document.getElementById('dropdownInput').focus();
    } else {
      if (document.querySelectorAll('.dropdown-menu').length !== 0) {
        document
          .getElementById('dropdown-menu')
          .classList.remove('hide-dropdown');
        document.getElementById('dropdown-menu').classList.add('hide-dropdown');
      }
      if (document.querySelectorAll('#dropdownInput').length !== 0)
        document.getElementById('dropdownInput').focus();
    }
  }

  render() {
    const { filterText } = this.state;
    const { options, stateName, stateValue, handleChangeProps } = this.props;

    let dropdownItems = [];

    options.forEach((item, index) => {
      dropdownItems.push({
        name: item.name,
        value: item.value,
        indexOf: index
      });
    });

    const filterRegex = new RegExp(`${filterText || ''}`, 'i');
    dropdownItems = dropdownItems.filter(item => filterRegex.test(item.name));

    return (
      <div data-componentid="DropdownSearch" className="dropdown is-active">
        <div data-componentid="DropdownSearch" className="dropdown-trigger">
          <span
            data-componentid="DropdownSearch"
            className="button is-fullwidth has-text-left"
            aria-haspopup="false"
            aria-controls="dropdown-menu"
          >
            <span data-componentid="DropdownSearch">
              {stateValue || 'Silakan pilih'}
            </span>
            <span data-componentid="DropdownSearch" className="icon is-small">
              <i
                data-componentid="DropdownSearch"
                className="fas fa-angle-down"
                aria-hidden="true"
              />
            </span>
          </span>
        </div>
        <div
          data-componentid="DropdownSearch"
          className="dropdown-menu hide-dropdown"
          id="dropdown-menu"
          role="menu"
        >
          <div data-componentid="DropdownSearch" className="dropdown-content">
            <input
              id="dropdownInput"
              data-componentid="DropdownInput"
              type="text"
              name="filterText"
              className="input dropdown-search"
              onChange={this.handleChange}
              value={filterText || ''}
            />
            <hr className="dropdown-divider" />
            {dropdownItems.map(item => (
              <span
                className="dropdown-item"
                key={item.indexOf}
                data-state="selectedValue"
                data-name={stateName}
                data-index={item.indexOf}
                data-value={item.value}
                onClick={e => {
                  handleChangeProps(e.target);
                  this.handleClick(e);
                }}
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }
}

export default DropdownSearch;

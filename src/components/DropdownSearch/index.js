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
    this.toggleMenu = this.toggleMenu.bind(this);
  }

  componentDidMount() {
    this.mounted = true;

    document.addEventListener('click', this.toggleMenu);

    const { stateName } = this.props;

    const dropdownInput = document.getElementById(`dropdownInput-${stateName}`);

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
              .getElementById(`dropdown-menu-${stateName}`)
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
    this.mounted = false;

    document.removeEventListener('click', this.toggleMenu, true);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleClick(e) {
    const { stateName } = this.props;

    document
      .getElementById(`dropdown-menu-${stateName}`)
      .classList.toggle('hide-dropdown');
    this.setState({ [e.target.dataset.state]: e.target.dataset.value });
  }

  // eslint-disable-next-line class-methods-use-this
  toggleMenu(e) {
    if (this.mounted) {
      const { componentid } = e.target.dataset;

      const { stateName } = this.props;

      if (componentid === `DropdownSearch-${stateName}`) {
        if (document.querySelectorAll('.dropdown-menu').length !== 0) {
          document
            .getElementById(`dropdown-menu-${stateName}`)
            .classList.toggle('hide-dropdown');
        }

        if (
          document.querySelectorAll(`#dropdownInput-${stateName}`).length !== 0
        ) {
          document.getElementById(`dropdownInput-${stateName}`).focus();
        }
      } else {
        if (document.querySelectorAll('.dropdown-menu').length !== 0) {
          document
            .getElementById(`dropdown-menu-${stateName}`)
            .classList.remove('hide-dropdown');
          document
            .getElementById(`dropdown-menu-${stateName}`)
            .classList.add('hide-dropdown');
        }
        if (
          document.querySelectorAll(`#dropdownInput-${stateName}`).length !== 0
        )
          document.getElementById(`dropdownInput-${stateName}`).focus();
      }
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
      <div
        data-componentid={`DropdownSearch-${stateName}`}
        className="dropdown is-active"
      >
        <div
          data-componentid={`DropdownSearch-${stateName}`}
          className="dropdown-trigger"
        >
          <span
            data-componentid={`DropdownSearch-${stateName}`}
            className="button is-fullwidth has-text-left"
            aria-haspopup="false"
            aria-controls="dropdown-menu"
          >
            <span data-componentid={`DropdownSearch-${stateName}`}>
              {stateValue || 'Silakan pilih'}
            </span>
            <span
              data-componentid={`DropdownSearch-${stateName}`}
              className="icon is-small"
            >
              <i
                data-componentid={`DropdownSearch-${stateName}`}
                className="fas fa-angle-down"
                aria-hidden="true"
              />
            </span>
          </span>
        </div>
        <div
          data-componentid={`DropdownSearch-${stateName}`}
          className="dropdown-menu hide-dropdown"
          id={`dropdown-menu-${stateName}`}
          role="menu"
        >
          <div
            data-componentid={`DropdownSearch-${stateName}`}
            className="dropdown-content"
          >
            <input
              id={`dropdownInput-${stateName}`}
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

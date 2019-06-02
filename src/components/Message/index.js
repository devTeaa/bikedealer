import React from 'react';

import '../../assets/css/component-message.css';

function ShowMessage(mode, content) {
  const globalMessage = document.getElementById('global-message');
  const globalMessageBody = document.getElementById('global-message-body');
  const globalMessageList = document.createElement('ul');

  if (Array.isArray(content)) {
    if (content.length) {
      content.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = item;
        globalMessageList.appendChild(li);
      });
    }
  } else {
    const li = document.createElement('li');
    li.innerHTML = content;
    globalMessageList.appendChild(li);
  }

  globalMessageBody.innerHTML = ``;
  globalMessageBody.appendChild(globalMessageList);

  globalMessage.classList = `message ${mode}`;

  globalMessage.classList.add('message-open');
  setTimeout(() => {
    globalMessage.classList.remove('message-open');
  }, 2000);
}

function ShowConfirm(content) {
  return new Promise(resolve => {
    const globalMessage = document.getElementById('global-message');
    const globalMessageBody = document.getElementById('global-message-body');
    const globalMessageList = document.createElement('ul');

    if (Array.isArray(content)) {
      if (content.length) {
        content.forEach(item => {
          const li = document.createElement('li');
          li.innerHTML = item;
          globalMessageList.appendChild(li);
        });
      }
    } else {
      const li = document.createElement('li');
      li.innerHTML = content;
      globalMessageList.appendChild(li);
    }

    globalMessageBody.innerHTML = ``;
    globalMessageBody.appendChild(globalMessageList);

    globalMessage.classList = `message is-warning`;

    const confirmationMessageContainer = document.createElement('div');
    confirmationMessageContainer.classList = 'flex flex-g-1';

    const confirmationMessageButtonYes = document.createElement('button');
    confirmationMessageButtonYes.classList = 'button is-success';
    confirmationMessageButtonYes.innerHTML = 'Yes';
    confirmationMessageButtonYes.addEventListener('click', () => {
      globalMessage.classList.remove('message-open');
      resolve(true);
    });

    const confirmationMessageButtonNo = document.createElement('button');
    confirmationMessageButtonNo.classList = 'button is-danger';
    confirmationMessageButtonNo.innerHTML = 'No';
    confirmationMessageButtonNo.addEventListener('click', () => {
      globalMessage.classList.remove('message-open');
      resolve(false);
    });

    confirmationMessageContainer.appendChild(confirmationMessageButtonYes);
    confirmationMessageContainer.appendChild(confirmationMessageButtonNo);

    globalMessageBody.appendChild(confirmationMessageContainer);

    globalMessage.classList.add('message-open');
    globalMessageBody.classList.add('flex');
    globalMessageBody.classList.add('flex-as-column');
    globalMessageBody.classList.add('flex-g-1');
  });
}

const Message = () => (
  <article id="global-message" className="message is-success">
    <div id="global-message-body" className="message-body" />
  </article>
);

function ShowSuccess(content) {
  ShowMessage('is-success', content);
}

function ShowError(content) {
  ShowMessage('is-danger', content);
}

export default Message;
export { ShowSuccess, ShowError, ShowConfirm };

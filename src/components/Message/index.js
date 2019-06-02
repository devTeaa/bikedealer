import React from 'react';

import '../../assets/css/component-message.css';

function ShowMessage(mode = 'is-success', content) {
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

  globalMessage.classList.toggle('message-open');
  setTimeout(() => {
    globalMessage.classList.toggle('message-open');
  }, 2000);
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
export { ShowSuccess, ShowError };

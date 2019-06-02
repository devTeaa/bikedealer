export class ValidationError extends Error {
  constructor(...message) {
    super(message);

    const messageValue = message[0];

    this.name = 'ValidationError';
    this.errors = messageValue;
  }
}

export class MessageError extends Error {
  constructor(...message) {
    super(message);
    this.name = 'MessageError';
  }
}

const GraphQLError = ex => {
  try {
    const errorMessage = JSON.parse(JSON.stringify(ex, undefined));

    return errorMessage.response.errors[0].message;
  } catch {
    return undefined;
  }
};

export const HandleError = ex => {
  let errorList = [];

  if (GraphQLError(ex)) {
    errorList.push(GraphQLError(ex));
  } else if (ex.response) {
    const { status, statusText } = ex.response;
    errorList.push(`${status} ${statusText}`);
  } else if (ex instanceof ValidationError) {
    const { errors } = ex;
    errorList = errors;
  } else {
    errorList.push(ex);
  }

  return errorList;
};

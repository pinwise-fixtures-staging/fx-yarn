import _ from 'lodash';

export const pickName = (user) => _.pick(user, ['name']);

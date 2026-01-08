import * as React from 'react';

import { Comment, User } from '@/types/api';

export enum ROLES {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

type RoleTypes = keyof typeof ROLES;

export const POLICIES = {
  'comment:delete': (user: User, comment: Comment) => {
    if (user.role === 'ADMIN') {
      return true;
    }

    if (user.role === 'USER' && comment.author?.id === user.id) {
      return true;
    }

    return false;
  },
};

type AuthorizationProps = {
  forbiddenFallback?: React.ReactNode;
  children: React.ReactNode;
} & (
  | {
      allowedRoles: RoleTypes[];
      policyCheck?: never;
    }
  | {
      allowedRoles?: never;
      policyCheck: boolean;
    }
);

export const Authorization = ({
  policyCheck,
  allowedRoles,
  forbiddenFallback = null,
  children,
}: AuthorizationProps) => {
  // const { checkAccess } = useAuthorization();

  let canAccess = true;

  // if (allowedRoles) {
  //   canAccess = checkAccess({ allowedRoles });
  // }

  // if (typeof policyCheck !== 'undefined') {
  //   canAccess = policyCheck;
  // }
  console.log('canAccess', canAccess);
  return <>{canAccess ? children : forbiddenFallback}</>;
};

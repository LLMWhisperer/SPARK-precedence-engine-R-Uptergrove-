export interface OSFAttributes {
  title: string;
  description: string;
  date_created: string;
  date_modified: string;
  tags: string[];
}

export interface OSFLinks {
  html: string;
  self: string;
}

export interface OSFNode {
  id: string;
  type: string;
  attributes: OSFAttributes;
  links: OSFLinks;
}

export interface OSFLogAttributes {
  action: string;
  date: string;
  params: Record<string, any>;
}

export interface OSFLogNode {
  id: string;
  type: string;
  attributes: OSFLogAttributes;
}

export interface OSFRegistrationAttributes {
  title: string;
  description: string;
  date_registered: string;
  date_created: string;
  pending_registration_approval: boolean;
}

export interface OSFRegistrationNode {
  id: string;
  type: string;
  attributes: OSFRegistrationAttributes;
  links: OSFLinks;
}

export interface OSFResponse<T> {
  data: T;
  meta: {
    version: string;
  };
}

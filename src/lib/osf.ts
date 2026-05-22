import { OSFLogNode, OSFNode, OSFRegistrationNode, OSFResponse } from '../types';

const OSF_BASE_URL = 'https://api.osf.io/v2/nodes/fz2ah';

export async function fetchOSFNodeMetadata(): Promise<OSFNode> {
  const response = await fetch(`${OSF_BASE_URL}/`);
  if (!response.ok) {
    throw new Error('Failed to fetch OSF node metadata');
  }
  const data: OSFResponse<OSFNode> = await response.json();
  return data.data;
}

export async function fetchOSFRegistrations(): Promise<OSFRegistrationNode[]> {
  const response = await fetch(`${OSF_BASE_URL}/registrations/`);
  if (!response.ok) {
    throw new Error('Failed to fetch OSF registrations');
  }
  const data: OSFResponse<OSFRegistrationNode[]> = await response.json();
  return data.data;
}

export async function fetchOSFLogs(): Promise<OSFLogNode[]> {
  const response = await fetch(`${OSF_BASE_URL}/logs/`);
  if (!response.ok) {
    throw new Error('Failed to fetch OSF logs');
  }
  const data: OSFResponse<OSFLogNode[]> = await response.json();
  return data.data;
}

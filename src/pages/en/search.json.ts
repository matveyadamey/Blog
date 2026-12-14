import type { APIRoute } from 'astro';
import { searchResponse } from '../../lib/search-json';

export const GET: APIRoute = () => searchResponse('en');

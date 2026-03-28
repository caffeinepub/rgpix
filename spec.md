# RGpix

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Project management: create, list, delete drone projects
- Image upload per project using blob-storage
- 2D map viewer using Leaflet with project images overlay
- Simple measurement tools (distance measurement on map)
- Dashboard with project stats and recent activity
- Authentication via authorization component
- PWA manifest for installability

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: projects CRUD (create, get, delete), image management per project, user authentication
2. Frontend: auth flow, dashboard, project list, project detail with image upload, map viewer with Leaflet, measurement tools
3. PWA manifest and service worker for install support

# Cloudflare Tunnel Deployment

This app is already listening on `localhost:3000`.

## 1) Login to Cloudflare

```bash
cloudflared tunnel login
```

Complete the browser auth flow and select the `bukidnon.biz` zone.

## 2) Create named tunnel

```bash
cloudflared tunnel create seagreen-project
```

Save the printed tunnel UUID.

## 3) Route DNS to the tunnel

```bash
cloudflared tunnel route dns seagreen-project seagreen.bukidnon.biz
```

## 4) Configure tunnel ingress

Copy the template and replace `<TUNNEL-UUID>`:

```bash
mkdir -p ~/.cloudflared
cp /home/devconxbbc/seagreen_project/deploy/cloudflare/config.example.yml ~/.cloudflared/config.yml
```

Edit:

- `tunnel: <TUNNEL-UUID>`
- `credentials-file: /home/devconxbbc/.cloudflared/<TUNNEL-UUID>.json`

## 5) Run tunnel

```bash
cloudflared tunnel run seagreen-project
```

When this works, open:

- `https://seagreen.bukidnon.biz/register`

## 6) Optional: install as system service

```bash
sudo cloudflared service install
sudo systemctl enable cloudflared
sudo systemctl restart cloudflared
sudo systemctl status cloudflared --no-pager
```

## App settings for production URL

Set `BASE_URL` in `/home/devconxbbc/seagreen_project/.env` to:

```env
BASE_URL=https://seagreen.bukidnon.biz/register
```

Then restart the app so payment redirects use `/register` URLs.

## Notes

- Ingress routes all paths on `seagreen.bukidnon.biz` to avoid broken asset/API paths.
- You can still use `/register` as your public entry URL.

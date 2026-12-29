/**
 * OPTIONAL LOCAL TURN CONFIGURATION TEMPLATE (PROJECT AFTERBURN)
 * ============================================================================
 * STRICT ZERO-BUDGET NOTE:
 *   - The game works WITHOUT this file using Google Public STUN
 *     (`stun:stun.l.google.com:19302`) in STUN-only mode.
 *   - Some networks (strict office/school Wi-Fi, symmetric NAT, mobile CGNAT)
 *     cannot connect peer-to-peer with STUN alone.
 *   - Optional free TURN fallback: Metered OpenRelay (currently advertised free
 *     tier: 20 GB/month, requires free registration at https://www.metered.ca/tools/openrelay/
 *     — verify current limits before use; free quotas are NOT unlimited or guaranteed).
 *
 * SECURITY — DO NOT COMMIT PRIVATE CREDENTIALS TO A PUBLIC REPO:
 *   1. Copy this file to:  turn-config.local.js
 *   2. Fill in your own free-tier credentials below (or paste them inside the
 *      in-game Multiplayer -> Network & Free TURN panel, which saves ONLY to
 *      your browser's localStorage).
 *   3. `turn-config.local.js` is listed in `.gitignore` so Git will ignore it.
 *
 * Do NOT use paid services or auto-upgrade plans. If your free quota runs out,
 * leave this disabled and the game will stay in STUN-only mode with an error
 * message when a network blocks direct connections.
 */
window.AFTERBURN_LOCAL_TURN_CONFIG = {
  providerName: 'Metered OpenRelay (Optional Free Tier)',
  monthlyQuotaGB: 20, // Currently advertised allowance — check provider dashboard
  iceServers: [
    // Example format (replace placeholders locally in turn-config.local.js):
    // {
    //   urls: [
    //     'turn:openrelay.metered.ca:80',
    //     'turn:openrelay.metered.ca:443',
    //     'turn:openrelay.metered.ca:443?transport=tcp'
    //   ],
    //   username: 'YOUR_FREE_OPENRELAY_USERNAME',
    //   credential: 'YOUR_FREE_OPENRELAY_CREDENTIAL'
    // }
  ]
};

/**
 * Utility functions for notifications
 */

export function isBroadcastNotif(notif) {
  return notif?.nguoiNhan === null || notif?.nguoiNhan === undefined;
}

export function notifId(notif) {
  return notif?._id || notif?.id || '';
}

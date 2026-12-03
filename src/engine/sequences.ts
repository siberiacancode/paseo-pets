// State transitions for each animal sprite set.
export const sequences: Record<string, Record<string,string[]>> = {
  "clippy": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "raccoon": {
    "sitIdle": [
      "walkRight",
      "runRight",
      "lie"
    ],
    "lie": [
      "walkRight",
      "walkLeft"
    ],
    "walkRight": [
      "sitIdle",
      "lie",
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "sitIdle",
      "lie",
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "sitIdle",
      "lie"
    ]
  },
  "totoro": {
    "sitIdle": [
      "walkRight",
      "lie"
    ],
    "lie": [
      "walkRight",
      "walkLeft"
    ],
    "walkRight": [
      "walkLeft",
      "sitIdle"
    ],
    "walkLeft": [
      "sitIdle",
      "climbWallLeft",
      "sitIdle"
    ],
    "climbWallLeft": [
      "wallHangLeft"
    ],
    "wallHangLeft": [
      "jumpDownLeft"
    ],
    "jumpDownLeft": [
      "land"
    ],
    "land": [
      "sitIdle",
      "walkRight",
      "lie"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft"
    ]
  },
  "panda": {
    "sitIdle": [
      "walkRight",
      "runRight",
      "lie"
    ],
    "lie": [
      "walkRight",
      "walkLeft"
    ],
    "walkRight": [
      "sitIdle",
      "lie",
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "sitIdle",
      "lie",
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "sitIdle",
      "lie"
    ]
  },
  "bunny": {
    "lie": [
      "sitIdle"
    ],
    "sitIdle": [
      "lie",
      "walkRight",
      "walkLeft",
      "standLeft",
      "standRight"
    ],
    "standLeft": [
      "lie",
      "walkRight",
      "walkLeft",
      "walkLeft"
    ],
    "standRight": [
      "lie",
      "walkRight",
      "walkRight",
      "walkLeft"
    ],
    "walkRight": [
      "walkLeft",
      "runRight",
      "runRight"
    ],
    "walkLeft": [
      "walkRight",
      "runLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft",
      "runLeft"
    ],
    "runLeft": [
      "standLeft"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "dog": {
    "sitIdle": [
      "walkRight",
      "runRight",
      "lie"
    ],
    "lie": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "snail": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "finley": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "sitIdle",
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "squirrel": {
    "sitIdle": [
      "walkRight",
      "walkLeft"
    ],
    "standRight": [
      "walkRight",
      "runRight",
      "walkLeft"
    ],
    "standLeft": [
      "walkLeft",
      "runLeft",
      "walkRight",
      "climbWallLeft"
    ],
    "walkRight": [
      "standRight",
      "runRight",
      "walkLeft",
      "walkRight"
    ],
    "walkLeft": [
      "standLeft",
      "runLeft",
      "climbWallLeft",
      "walkRight",
      "walkLeft"
    ],
    "runRight": [
      "runLeft",
      "walkRight",
      "walkRight",
      "standRight"
    ],
    "runLeft": [
      "runRight",
      "walkLeft",
      "walkLeft",
      "standLeft",
      "climbWallLeft"
    ],
    "climbWallLeft": [
      "wallDigLeft"
    ],
    "wallDigLeft": [
      "wallNap"
    ],
    "wallNap": [
      "wallHangLeft"
    ],
    "wallHangLeft": [
      "jumpDownLeft"
    ],
    "jumpDownLeft": [
      "land"
    ],
    "land": [
      "sitIdle",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "swipe": [
      "sitIdle"
    ],
    "idleWithBall": [
      "runRight",
      "runLeft"
    ]
  },
  "rat": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "skeleton": {
    "sitIdle": [
      "walkRight"
    ],
    "standRight": [
      "walkRight",
      "walkRight",
      "walkLeft",
      "standRight"
    ],
    "standLeft": [
      "walkRight",
      "walkLeft",
      "walkLeft",
      "standLeft"
    ],
    "walkRight": [
      "walkLeft",
      "standRight"
    ],
    "walkLeft": [
      "walkRight",
      "standLeft"
    ],
    "chase": [
      "idleWithBall"
    ],
    "swipe": [
      "sitIdle"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft"
    ]
  },
  "rocky": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "sitIdle",
      "runRight"
    ],
    "runRight": [
      "sitIdle",
      "walkRight"
    ]
  },
  "crab": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "snake": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "fox": {
    "sitIdle": [
      "lie",
      "walkRight",
      "walkLeft",
      "runRight",
      "runLeft"
    ],
    "lie": [
      "walkRight",
      "walkLeft",
      "runRight",
      "runLeft"
    ],
    "walkRight": [
      "sitIdle",
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runRight": [
      "lie",
      "sitIdle",
      "walkLeft",
      "runLeft"
    ],
    "runLeft": [
      "lie",
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "lie",
      "walkRight",
      "walkLeft",
      "runRight",
      "runLeft"
    ]
  },
  "frog": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "horse": {
    "sitIdle": [
      "walkRight"
    ],
    "standRight": [
      "walkRight",
      "walkRight",
      "walkLeft",
      "standRight"
    ],
    "standLeft": [
      "walkRight",
      "walkLeft",
      "walkLeft",
      "standLeft"
    ],
    "walkRight": [
      "walkLeft",
      "runRight",
      "runLeft",
      "standRight",
      "standRight",
      "standRight"
    ],
    "runRight": [
      "walkRight",
      "walkRight",
      "runLeft"
    ],
    "walkLeft": [
      "walkRight",
      "runLeft",
      "runRight",
      "standLeft",
      "standLeft",
      "standLeft"
    ],
    "runLeft": [
      "walkLeft",
      "walkLeft",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "swipe": [
      "sitIdle"
    ],
    "idleWithBall": [
      "runRight",
      "runLeft",
      "standRight",
      "standLeft"
    ]
  },
  "rubberduck": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "cat": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "climbWallLeft",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "climbWallLeft",
      "walkRight",
      "runRight"
    ],
    "climbWallLeft": [
      "wallHangLeft"
    ],
    "wallHangLeft": [
      "jumpDownLeft"
    ],
    "jumpDownLeft": [
      "land"
    ],
    "land": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "morph": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "chicken": {
    "sitIdle": [
      "walkRight",
      "runRight",
      "swipe"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "swipe": [
      "sitIdle"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight",
      "swipe"
    ]
  },
  "zappy": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "monkey": {
    "sitIdle": [
      "walkRight"
    ],
    "walkRight": [
      "sitIdle",
      "walkLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "sitIdle"
    ]
  },
  "cockatiel": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "turtle": {
    "sitIdle": [
      "walkRight",
      "runRight",
      "lie"
    ],
    "lie": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "lie",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "deno": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "runLeft": [
      "sitIdle",
      "walkRight",
      "runRight"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  },
  "mod": {
    "sitIdle": [
      "walkRight",
      "runRight"
    ],
    "walkRight": [
      "walkLeft",
      "runLeft"
    ],
    "runRight": [
      "walkLeft",
      "runLeft"
    ],
    "walkLeft": [
      "sitIdle"
    ],
    "runLeft": [
      "sitIdle"
    ],
    "chase": [
      "idleWithBall"
    ],
    "idleWithBall": [
      "walkRight",
      "walkLeft",
      "runLeft",
      "runRight"
    ]
  }
};

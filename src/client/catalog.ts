export interface Species { id: string; name: string; pack: "animals" | "pokemon"; variant: string; generation: number; dexId?: number; frames: Record<string,string>; idle: string; walk: string }
import a0 from "../../assets/animals/chicken/brown_idle_8fps.gif?inline";
import a1 from "../../assets/animals/chicken/brown_run_8fps.gif?inline";
import a2 from "../../assets/animals/chicken/brown_swipe_8fps.gif?inline";
import a3 from "../../assets/animals/chicken/brown_walk_8fps.gif?inline";
import a4 from "../../assets/animals/chicken/brown_walk_fast_8fps.gif?inline";
import a5 from "../../assets/animals/chicken/brown_with_ball_8fps.gif?inline";
import a6 from "../../assets/animals/chicken/gray_idle_8fps.gif?inline";
import a7 from "../../assets/animals/chicken/gray_run_8fps.gif?inline";
import a8 from "../../assets/animals/chicken/gray_swipe_8fps.gif?inline";
import a9 from "../../assets/animals/chicken/gray_walk_8fps.gif?inline";
import a10 from "../../assets/animals/chicken/gray_walk_fast_8fps.gif?inline";
import a11 from "../../assets/animals/chicken/gray_with_ball_8fps.gif?inline";
import a12 from "../../assets/animals/chicken/white_idle_8fps.gif?inline";
import a13 from "../../assets/animals/chicken/white_run_8fps.gif?inline";
import a14 from "../../assets/animals/chicken/white_swipe_8fps.gif?inline";
import a15 from "../../assets/animals/chicken/white_walk_8fps.gif?inline";
import a16 from "../../assets/animals/chicken/white_walk_fast_8fps.gif?inline";
import a17 from "../../assets/animals/chicken/white_with_ball_8fps.gif?inline";
import a18 from "../../assets/animals/clippy/black_idle_8fps.gif?inline";
import a19 from "../../assets/animals/clippy/black_run_8fps.gif?inline";
import a20 from "../../assets/animals/clippy/black_swipe_8fps.gif?inline";
import a21 from "../../assets/animals/clippy/black_walk_8fps.gif?inline";
import a22 from "../../assets/animals/clippy/black_walk_fast_8fps.gif?inline";
import a23 from "../../assets/animals/clippy/black_with_ball_8fps.gif?inline";
import a24 from "../../assets/animals/clippy/brown_idle_8fps.gif?inline";
import a25 from "../../assets/animals/clippy/brown_run_8fps.gif?inline";
import a26 from "../../assets/animals/clippy/brown_swipe_8fps.gif?inline";
import a27 from "../../assets/animals/clippy/brown_walk_8fps.gif?inline";
import a28 from "../../assets/animals/clippy/brown_walk_fast_8fps.gif?inline";
import a29 from "../../assets/animals/clippy/brown_with_ball_8fps.gif?inline";
import a30 from "../../assets/animals/clippy/green_idle_8fps.gif?inline";
import a31 from "../../assets/animals/clippy/green_run_8fps.gif?inline";
import a32 from "../../assets/animals/clippy/green_swipe_8fps.gif?inline";
import a33 from "../../assets/animals/clippy/green_walk_8fps.gif?inline";
import a34 from "../../assets/animals/clippy/green_walk_fast_8fps.gif?inline";
import a35 from "../../assets/animals/clippy/green_with_ball_8fps.gif?inline";
import a36 from "../../assets/animals/clippy/yellow_idle_8fps.gif?inline";
import a37 from "../../assets/animals/clippy/yellow_run_8fps.gif?inline";
import a38 from "../../assets/animals/clippy/yellow_swipe_8fps.gif?inline";
import a39 from "../../assets/animals/clippy/yellow_walk_8fps.gif?inline";
import a40 from "../../assets/animals/clippy/yellow_walk_fast_8fps.gif?inline";
import a41 from "../../assets/animals/clippy/yellow_with_ball_8fps.gif?inline";
import a42 from "../../assets/animals/cockatiel/brown_idle_8fps.gif?inline";
import a43 from "../../assets/animals/cockatiel/brown_run_8fps.gif?inline";
import a44 from "../../assets/animals/cockatiel/brown_swipe_8fps.gif?inline";
import a45 from "../../assets/animals/cockatiel/brown_walk_8fps.gif?inline";
import a46 from "../../assets/animals/cockatiel/brown_walk_fast_8fps.gif?inline";
import a47 from "../../assets/animals/cockatiel/brown_with_ball_8fps.gif?inline";
import a48 from "../../assets/animals/cockatiel/gray_idle_8fps.gif?inline";
import a49 from "../../assets/animals/cockatiel/gray_run_8fps.gif?inline";
import a50 from "../../assets/animals/cockatiel/gray_swipe_8fps.gif?inline";
import a51 from "../../assets/animals/cockatiel/gray_walk_8fps.gif?inline";
import a52 from "../../assets/animals/cockatiel/gray_walk_fast_8fps.gif?inline";
import a53 from "../../assets/animals/cockatiel/gray_with_ball_8fps.gif?inline";
import a54 from "../../assets/animals/cockatiel/piedpearl_idle_8fps.gif?inline";
import a55 from "../../assets/animals/cockatiel/piedpearl_run_8fps.gif?inline";
import a56 from "../../assets/animals/cockatiel/piedpearl_swipe_8fps.gif?inline";
import a57 from "../../assets/animals/cockatiel/piedpearl_walk_8fps.gif?inline";
import a58 from "../../assets/animals/cockatiel/piedpearl_walk_fast_8fps.gif?inline";
import a59 from "../../assets/animals/cockatiel/piedpearl_with_ball_8fps.gif?inline";
import a60 from "../../assets/animals/cockatiel/whiteface_idle_8fps.gif?inline";
import a61 from "../../assets/animals/cockatiel/whiteface_run_8fps.gif?inline";
import a62 from "../../assets/animals/cockatiel/whiteface_swipe_8fps.gif?inline";
import a63 from "../../assets/animals/cockatiel/whiteface_walk_8fps.gif?inline";
import a64 from "../../assets/animals/cockatiel/whiteface_walk_fast_8fps.gif?inline";
import a65 from "../../assets/animals/cockatiel/whiteface_with_ball_8fps.gif?inline";
import a66 from "../../assets/animals/crab/red_idle_8fps.gif?inline";
import a67 from "../../assets/animals/crab/red_run_8fps.gif?inline";
import a68 from "../../assets/animals/crab/red_swipe_8fps.gif?inline";
import a69 from "../../assets/animals/crab/red_walk_8fps.gif?inline";
import a70 from "../../assets/animals/crab/red_walk_fast_8fps.gif?inline";
import a71 from "../../assets/animals/crab/red_with_ball_8fps.gif?inline";
import a72 from "../../assets/animals/deno/green_idle_8fps.gif?inline";
import a73 from "../../assets/animals/deno/green_run_8fps.gif?inline";
import a74 from "../../assets/animals/deno/green_swipe_8fps.gif?inline";
import a75 from "../../assets/animals/deno/green_walk_8fps.gif?inline";
import a76 from "../../assets/animals/deno/green_walk_fast_8fps.gif?inline";
import a77 from "../../assets/animals/deno/green_with_ball_8fps.gif?inline";
import a78 from "../../assets/animals/dog/akita_idle_8fps.gif?inline";
import a79 from "../../assets/animals/dog/akita_lie_8fps.gif?inline";
import a80 from "../../assets/animals/dog/akita_run_8fps.gif?inline";
import a81 from "../../assets/animals/dog/akita_swipe_8fps.gif?inline";
import a82 from "../../assets/animals/dog/akita_walk_8fps.gif?inline";
import a83 from "../../assets/animals/dog/akita_walk_fast_8fps.gif?inline";
import a84 from "../../assets/animals/dog/akita_with_ball_8fps.gif?inline";
import a85 from "../../assets/animals/dog/black_idle_8fps.gif?inline";
import a86 from "../../assets/animals/dog/black_lie_8fps.gif?inline";
import a87 from "../../assets/animals/dog/black_run_8fps.gif?inline";
import a88 from "../../assets/animals/dog/black_swipe_8fps.gif?inline";
import a89 from "../../assets/animals/dog/black_walk_8fps.gif?inline";
import a90 from "../../assets/animals/dog/black_walk_fast_8fps.gif?inline";
import a91 from "../../assets/animals/dog/black_with_ball_8fps.gif?inline";
import a92 from "../../assets/animals/dog/brown_idle_8fps.gif?inline";
import a93 from "../../assets/animals/dog/brown_lie_8fps.gif?inline";
import a94 from "../../assets/animals/dog/brown_run_8fps.gif?inline";
import a95 from "../../assets/animals/dog/brown_swipe_8fps.gif?inline";
import a96 from "../../assets/animals/dog/brown_walk_8fps.gif?inline";
import a97 from "../../assets/animals/dog/brown_walk_fast_8fps.gif?inline";
import a98 from "../../assets/animals/dog/brown_with_ball_8fps.gif?inline";
import a99 from "../../assets/animals/dog/red_idle_8fps.gif?inline";
import a100 from "../../assets/animals/dog/red_lie_8fps.gif?inline";
import a101 from "../../assets/animals/dog/red_run_8fps.gif?inline";
import a102 from "../../assets/animals/dog/red_swipe_8fps.gif?inline";
import a103 from "../../assets/animals/dog/red_walk_8fps.gif?inline";
import a104 from "../../assets/animals/dog/red_walk_fast_8fps.gif?inline";
import a105 from "../../assets/animals/dog/red_with_ball_8fps.gif?inline";
import a106 from "../../assets/animals/dog/white_idle_8fps.gif?inline";
import a107 from "../../assets/animals/dog/white_lie_8fps.gif?inline";
import a108 from "../../assets/animals/dog/white_run_8fps.gif?inline";
import a109 from "../../assets/animals/dog/white_swipe_8fps.gif?inline";
import a110 from "../../assets/animals/dog/white_walk_8fps.gif?inline";
import a111 from "../../assets/animals/dog/white_walk_fast_8fps.gif?inline";
import a112 from "../../assets/animals/dog/white_with_ball_8fps.gif?inline";
import a113 from "../../assets/animals/finley/blue_idle_8fps.gif?inline";
import a114 from "../../assets/animals/finley/blue_run_8fps.gif?inline";
import a115 from "../../assets/animals/finley/blue_swipe_8fps.gif?inline";
import a116 from "../../assets/animals/finley/blue_walk_8fps.gif?inline";
import a117 from "../../assets/animals/finley/blue_walk_fast_8fps.gif?inline";
import a118 from "../../assets/animals/finley/blue_with_ball_8fps.gif?inline";
import a119 from "../../assets/animals/fox/red_idle_8fps.gif?inline";
import a120 from "../../assets/animals/fox/red_lie_8fps.gif?inline";
import a121 from "../../assets/animals/fox/red_run_8fps.gif?inline";
import a122 from "../../assets/animals/fox/red_swipe_8fps.gif?inline";
import a123 from "../../assets/animals/fox/red_walk_8fps.gif?inline";
import a124 from "../../assets/animals/fox/red_walk_fast_8fps.gif?inline";
import a125 from "../../assets/animals/fox/red_with_ball_8fps.gif?inline";
import a126 from "../../assets/animals/fox/white_idle_8fps.gif?inline";
import a127 from "../../assets/animals/fox/white_lie_8fps.gif?inline";
import a128 from "../../assets/animals/fox/white_run_8fps.gif?inline";
import a129 from "../../assets/animals/fox/white_swipe_8fps.gif?inline";
import a130 from "../../assets/animals/fox/white_walk_8fps.gif?inline";
import a131 from "../../assets/animals/fox/white_walk_fast_8fps.gif?inline";
import a132 from "../../assets/animals/fox/white_with_ball_8fps.gif?inline";
import a133 from "../../assets/animals/horse/black_idle_8fps.gif?inline";
import a134 from "../../assets/animals/horse/black_run_8fps.gif?inline";
import a135 from "../../assets/animals/horse/black_stand_8fps.gif?inline";
import a136 from "../../assets/animals/horse/black_swipe_8fps.gif?inline";
import a137 from "../../assets/animals/horse/black_walk_8fps.gif?inline";
import a138 from "../../assets/animals/horse/black_walk_fast_8fps.gif?inline";
import a139 from "../../assets/animals/horse/black_with_ball_8fps.gif?inline";
import a140 from "../../assets/animals/horse/brown_idle_8fps.gif?inline";
import a141 from "../../assets/animals/horse/brown_run_8fps.gif?inline";
import a142 from "../../assets/animals/horse/brown_stand_8fps.gif?inline";
import a143 from "../../assets/animals/horse/brown_swipe_8fps.gif?inline";
import a144 from "../../assets/animals/horse/brown_walk_8fps.gif?inline";
import a145 from "../../assets/animals/horse/brown_walk_fast_8fps.gif?inline";
import a146 from "../../assets/animals/horse/brown_with_ball_8fps.gif?inline";
import a147 from "../../assets/animals/horse/magical_idle_8fps.gif?inline";
import a148 from "../../assets/animals/horse/magical_run_8fps.gif?inline";
import a149 from "../../assets/animals/horse/magical_stand_8fps.gif?inline";
import a150 from "../../assets/animals/horse/magical_swipe_8fps.gif?inline";
import a151 from "../../assets/animals/horse/magical_walk_8fps.gif?inline";
import a152 from "../../assets/animals/horse/magical_walk_fast_8fps.gif?inline";
import a153 from "../../assets/animals/horse/magical_with_ball_8fps.gif?inline";
import a154 from "../../assets/animals/horse/warrior_idle_8fps.gif?inline";
import a155 from "../../assets/animals/horse/warrior_run_8fps.gif?inline";
import a156 from "../../assets/animals/horse/warrior_stand_8fps.gif?inline";
import a157 from "../../assets/animals/horse/warrior_swipe_8fps.gif?inline";
import a158 from "../../assets/animals/horse/warrior_walk_8fps.gif?inline";
import a159 from "../../assets/animals/horse/warrior_walk_fast_8fps.gif?inline";
import a160 from "../../assets/animals/horse/warrior_with_ball_8fps.gif?inline";
import a161 from "../../assets/animals/horse/white_idle_8fps.gif?inline";
import a162 from "../../assets/animals/horse/white_run_8fps.gif?inline";
import a163 from "../../assets/animals/horse/white_stand_8fps.gif?inline";
import a164 from "../../assets/animals/horse/white_swipe_8fps.gif?inline";
import a165 from "../../assets/animals/horse/white_walk_8fps.gif?inline";
import a166 from "../../assets/animals/horse/white_walk_fast_8fps.gif?inline";
import a167 from "../../assets/animals/horse/white_with_ball_8fps.gif?inline";
import a168 from "../../assets/animals/mod/purple_idle_8fps.gif?inline";
import a169 from "../../assets/animals/mod/purple_run_8fps.gif?inline";
import a170 from "../../assets/animals/mod/purple_swipe_8fps.gif?inline";
import a171 from "../../assets/animals/mod/purple_walk_8fps.gif?inline";
import a172 from "../../assets/animals/mod/purple_walk_fast_8fps.gif?inline";
import a173 from "../../assets/animals/mod/purple_with_ball_8fps.gif?inline";
import a174 from "../../assets/animals/monkey/gray_idle_8fps.gif?inline";
import a175 from "../../assets/animals/monkey/gray_run_8fps.gif?inline";
import a176 from "../../assets/animals/monkey/gray_swipe_8fps.gif?inline";
import a177 from "../../assets/animals/monkey/gray_walk_8fps.gif?inline";
import a178 from "../../assets/animals/monkey/gray_with_ball_8fps.gif?inline";
import a179 from "../../assets/animals/morph/purple_idle_8fps.gif?inline";
import a180 from "../../assets/animals/morph/purple_run_8fps.gif?inline";
import a181 from "../../assets/animals/morph/purple_swipe_8fps.gif?inline";
import a182 from "../../assets/animals/morph/purple_walk_8fps.gif?inline";
import a183 from "../../assets/animals/morph/purple_walk_fast_8fps.gif?inline";
import a184 from "../../assets/animals/morph/purple_with_ball_8fps.gif?inline";
import a185 from "../../assets/animals/panda/black_idle_8fps.gif?inline";
import a186 from "../../assets/animals/panda/black_lie_8fps.gif?inline";
import a187 from "../../assets/animals/panda/black_run_8fps.gif?inline";
import a188 from "../../assets/animals/panda/black_swipe_8fps.gif?inline";
import a189 from "../../assets/animals/panda/black_walk_8fps.gif?inline";
import a190 from "../../assets/animals/panda/black_walk_fast_8fps.gif?inline";
import a191 from "../../assets/animals/panda/black_with_ball_8fps.gif?inline";
import a192 from "../../assets/animals/panda/brown_idle_8fps.gif?inline";
import a193 from "../../assets/animals/panda/brown_lie_8fps.gif?inline";
import a194 from "../../assets/animals/panda/brown_run_8fps.gif?inline";
import a195 from "../../assets/animals/panda/brown_swipe_8fps.gif?inline";
import a196 from "../../assets/animals/panda/brown_walk_8fps.gif?inline";
import a197 from "../../assets/animals/panda/brown_walk_fast_8fps.gif?inline";
import a198 from "../../assets/animals/panda/brown_with_ball_8fps.gif?inline";
import a199 from "../../assets/animals/raccoon/gray_idle_8fps.gif?inline";
import a200 from "../../assets/animals/raccoon/gray_jimothy_idle_8fps.gif?inline";
import a201 from "../../assets/animals/raccoon/gray_jimothy_lie_8fps.gif?inline";
import a202 from "../../assets/animals/raccoon/gray_jimothy_run_8fps.gif?inline";
import a203 from "../../assets/animals/raccoon/gray_jimothy_swipe_8fps.gif?inline";
import a204 from "../../assets/animals/raccoon/gray_jimothy_walk_8fps.gif?inline";
import a205 from "../../assets/animals/raccoon/gray_jimothy_walk_fast_8fps.gif?inline";
import a206 from "../../assets/animals/raccoon/gray_jimothy_with_ball_8fps.gif?inline";
import a207 from "../../assets/animals/raccoon/gray_lie_8fps.gif?inline";
import a208 from "../../assets/animals/raccoon/gray_run_8fps.gif?inline";
import a209 from "../../assets/animals/raccoon/gray_swipe_8fps.gif?inline";
import a210 from "../../assets/animals/raccoon/gray_walk_8fps.gif?inline";
import a211 from "../../assets/animals/raccoon/gray_walk_fast_8fps.gif?inline";
import a212 from "../../assets/animals/raccoon/gray_with_ball_8fps.gif?inline";
import a213 from "../../assets/animals/rat/brown_idle_8fps.gif?inline";
import a214 from "../../assets/animals/rat/brown_run_8fps.gif?inline";
import a215 from "../../assets/animals/rat/brown_swipe_8fps.gif?inline";
import a216 from "../../assets/animals/rat/brown_walk_8fps.gif?inline";
import a217 from "../../assets/animals/rat/brown_walk_fast_8fps.gif?inline";
import a218 from "../../assets/animals/rat/brown_with_ball_8fps.gif?inline";
import a219 from "../../assets/animals/rat/gray_idle_8fps.gif?inline";
import a220 from "../../assets/animals/rat/gray_run_8fps.gif?inline";
import a221 from "../../assets/animals/rat/gray_swipe_8fps.gif?inline";
import a222 from "../../assets/animals/rat/gray_walk_8fps.gif?inline";
import a223 from "../../assets/animals/rat/gray_walk_fast_8fps.gif?inline";
import a224 from "../../assets/animals/rat/gray_with_ball_8fps.gif?inline";
import a225 from "../../assets/animals/rat/white_idle_8fps.gif?inline";
import a226 from "../../assets/animals/rat/white_run_8fps.gif?inline";
import a227 from "../../assets/animals/rat/white_swipe_8fps.gif?inline";
import a228 from "../../assets/animals/rat/white_walk_8fps.gif?inline";
import a229 from "../../assets/animals/rat/white_walk_fast_8fps.gif?inline";
import a230 from "../../assets/animals/rat/white_with_ball_8fps.gif?inline";
import a231 from "../../assets/animals/rocky/gray_idle_8fps.gif?inline";
import a232 from "../../assets/animals/rocky/gray_run_8fps.gif?inline";
import a233 from "../../assets/animals/rocky/gray_swipe_8fps.gif?inline";
import a234 from "../../assets/animals/rocky/gray_walk_8fps.gif?inline";
import a235 from "../../assets/animals/rocky/gray_walk_fast_8fps.gif?inline";
import a236 from "../../assets/animals/rubber-duck/yellow_idle_8fps.gif?inline";
import a237 from "../../assets/animals/rubber-duck/yellow_run_8fps.gif?inline";
import a238 from "../../assets/animals/rubber-duck/yellow_swipe_8fps.gif?inline";
import a239 from "../../assets/animals/rubber-duck/yellow_walk_8fps.gif?inline";
import a240 from "../../assets/animals/rubber-duck/yellow_walk_fast_8fps.gif?inline";
import a241 from "../../assets/animals/rubber-duck/yellow_with_ball_8fps.gif?inline";
import a242 from "../../assets/animals/skeleton/blue_idle_8fps.gif?inline";
import a243 from "../../assets/animals/skeleton/blue_run_8fps.gif?inline";
import a244 from "../../assets/animals/skeleton/blue_stand_8fps.gif?inline";
import a245 from "../../assets/animals/skeleton/blue_swipe_8fps.gif?inline";
import a246 from "../../assets/animals/skeleton/blue_walk_8fps.gif?inline";
import a247 from "../../assets/animals/skeleton/blue_with_ball_8fps.gif?inline";
import a248 from "../../assets/animals/skeleton/brown_idle_8fps.gif?inline";
import a249 from "../../assets/animals/skeleton/brown_run_8fps.gif?inline";
import a250 from "../../assets/animals/skeleton/brown_stand_8fps.gif?inline";
import a251 from "../../assets/animals/skeleton/brown_swipe_8fps.gif?inline";
import a252 from "../../assets/animals/skeleton/brown_walk_8fps.gif?inline";
import a253 from "../../assets/animals/skeleton/brown_with_ball_8fps.gif?inline";
import a254 from "../../assets/animals/skeleton/green_idle_8fps.gif?inline";
import a255 from "../../assets/animals/skeleton/green_run_8fps.gif?inline";
import a256 from "../../assets/animals/skeleton/green_stand_8fps.gif?inline";
import a257 from "../../assets/animals/skeleton/green_swipe_8fps.gif?inline";
import a258 from "../../assets/animals/skeleton/green_walk_8fps.gif?inline";
import a259 from "../../assets/animals/skeleton/green_with_ball_8fps.gif?inline";
import a260 from "../../assets/animals/skeleton/orange_idle_8fps.gif?inline";
import a261 from "../../assets/animals/skeleton/orange_run_8fps.gif?inline";
import a262 from "../../assets/animals/skeleton/orange_stand_8fps.gif?inline";
import a263 from "../../assets/animals/skeleton/orange_swipe_8fps.gif?inline";
import a264 from "../../assets/animals/skeleton/orange_walk_8fps.gif?inline";
import a265 from "../../assets/animals/skeleton/orange_with_ball_8fps.gif?inline";
import a266 from "../../assets/animals/skeleton/pink_idle_8fps.gif?inline";
import a267 from "../../assets/animals/skeleton/pink_run_8fps.gif?inline";
import a268 from "../../assets/animals/skeleton/pink_stand_8fps.gif?inline";
import a269 from "../../assets/animals/skeleton/pink_swipe_8fps.gif?inline";
import a270 from "../../assets/animals/skeleton/pink_walk_8fps.gif?inline";
import a271 from "../../assets/animals/skeleton/pink_with_ball_8fps.gif?inline";
import a272 from "../../assets/animals/skeleton/purple_idle_8fps.gif?inline";
import a273 from "../../assets/animals/skeleton/purple_run_8fps.gif?inline";
import a274 from "../../assets/animals/skeleton/purple_stand_8fps.gif?inline";
import a275 from "../../assets/animals/skeleton/purple_swipe_8fps.gif?inline";
import a276 from "../../assets/animals/skeleton/purple_walk_8fps.gif?inline";
import a277 from "../../assets/animals/skeleton/purple_with_ball_8fps.gif?inline";
import a278 from "../../assets/animals/skeleton/red_idle_8fps.gif?inline";
import a279 from "../../assets/animals/skeleton/red_run_8fps.gif?inline";
import a280 from "../../assets/animals/skeleton/red_stand_8fps.gif?inline";
import a281 from "../../assets/animals/skeleton/red_swipe_8fps.gif?inline";
import a282 from "../../assets/animals/skeleton/red_walk_8fps.gif?inline";
import a283 from "../../assets/animals/skeleton/red_with_ball_8fps.gif?inline";
import a284 from "../../assets/animals/skeleton/warrior_idle_8fps.gif?inline";
import a285 from "../../assets/animals/skeleton/warrior_run_8fps.gif?inline";
import a286 from "../../assets/animals/skeleton/warrior_stand_8fps.gif?inline";
import a287 from "../../assets/animals/skeleton/warrior_swipe_8fps.gif?inline";
import a288 from "../../assets/animals/skeleton/warrior_walk_8fps.gif?inline";
import a289 from "../../assets/animals/skeleton/warrior_with_ball_8fps.gif?inline";
import a290 from "../../assets/animals/skeleton/white_idle_8fps.gif?inline";
import a291 from "../../assets/animals/skeleton/white_run_8fps.gif?inline";
import a292 from "../../assets/animals/skeleton/white_stand_8fps.gif?inline";
import a293 from "../../assets/animals/skeleton/white_swipe_8fps.gif?inline";
import a294 from "../../assets/animals/skeleton/white_walk_8fps.gif?inline";
import a295 from "../../assets/animals/skeleton/white_with_ball_8fps.gif?inline";
import a296 from "../../assets/animals/skeleton/yellow_idle_8fps.gif?inline";
import a297 from "../../assets/animals/skeleton/yellow_run_8fps.gif?inline";
import a298 from "../../assets/animals/skeleton/yellow_stand_8fps.gif?inline";
import a299 from "../../assets/animals/skeleton/yellow_swipe_8fps.gif?inline";
import a300 from "../../assets/animals/skeleton/yellow_walk_8fps.gif?inline";
import a301 from "../../assets/animals/skeleton/yellow_with_ball_8fps.gif?inline";
import a302 from "../../assets/animals/snail/brown_idle_8fps.gif?inline";
import a303 from "../../assets/animals/snail/brown_run_8fps.gif?inline";
import a304 from "../../assets/animals/snail/brown_swipe_8fps.gif?inline";
import a305 from "../../assets/animals/snail/brown_walk_8fps.gif?inline";
import a306 from "../../assets/animals/snail/brown_walk_fast_8fps.gif?inline";
import a307 from "../../assets/animals/snail/brown_with_ball_8fps.gif?inline";
import a308 from "../../assets/animals/snake/green_idle_8fps.gif?inline";
import a309 from "../../assets/animals/snake/green_run_8fps.gif?inline";
import a310 from "../../assets/animals/snake/green_swipe_8fps.gif?inline";
import a311 from "../../assets/animals/snake/green_walk_8fps.gif?inline";
import a312 from "../../assets/animals/snake/green_walk_fast_8fps.gif?inline";
import a313 from "../../assets/animals/snake/green_with_ball_8fps.gif?inline";
import a314 from "../../assets/animals/totoro/gray_fall_from_grab_8fps.gif?inline";
import a315 from "../../assets/animals/totoro/gray_idle_8fps.gif?inline";
import a316 from "../../assets/animals/totoro/gray_jump_8fps.gif?inline";
import a317 from "../../assets/animals/totoro/gray_land_8fps.gif?inline";
import a318 from "../../assets/animals/totoro/gray_lie_8fps.gif?inline";
import a319 from "../../assets/animals/totoro/gray_run_8fps.gif?inline";
import a320 from "../../assets/animals/totoro/gray_swipe_8fps.gif?inline";
import a321 from "../../assets/animals/totoro/gray_walk_8fps.gif?inline";
import a322 from "../../assets/animals/totoro/gray_wallclimb_8fps.gif?inline";
import a323 from "../../assets/animals/totoro/gray_wallgrab_8fps.gif?inline";
import a324 from "../../assets/animals/totoro/gray_with_ball_8fps.gif?inline";
import a325 from "../../assets/animals/turtle/green_idle_8fps.gif?inline";
import a326 from "../../assets/animals/turtle/green_lie_8fps.gif?inline";
import a327 from "../../assets/animals/turtle/green_run_8fps.gif?inline";
import a328 from "../../assets/animals/turtle/green_swipe_8fps.gif?inline";
import a329 from "../../assets/animals/turtle/green_walk_8fps.gif?inline";
import a330 from "../../assets/animals/turtle/green_walk_fast_8fps.gif?inline";
import a331 from "../../assets/animals/turtle/green_with_ball_8fps.gif?inline";
import a332 from "../../assets/animals/turtle/orange_idle_8fps.gif?inline";
import a333 from "../../assets/animals/turtle/orange_lie_8fps.gif?inline";
import a334 from "../../assets/animals/turtle/orange_run_8fps.gif?inline";
import a335 from "../../assets/animals/turtle/orange_swipe_8fps.gif?inline";
import a336 from "../../assets/animals/turtle/orange_walk_8fps.gif?inline";
import a337 from "../../assets/animals/turtle/orange_walk_fast_8fps.gif?inline";
import a338 from "../../assets/animals/turtle/orange_with_ball_8fps.gif?inline";
import a339 from "../../assets/animals/zappy/yellow_idle_8fps.gif?inline";
import a340 from "../../assets/animals/zappy/yellow_run_8fps.gif?inline";
import a341 from "../../assets/animals/zappy/yellow_swipe_8fps.gif?inline";
import a342 from "../../assets/animals/zappy/yellow_walk_8fps.gif?inline";
import a343 from "../../assets/animals/zappy/yellow_walk_fast_8fps.gif?inline";
import a344 from "../../assets/animals/zappy/yellow_with_ball_8fps.gif?inline";
import a345 from "../../assets/pokemon/gen4/abomasnow/default_idle_8fps.gif?inline";
import a346 from "../../assets/pokemon/gen4/abomasnow/default_walk_8fps.gif?inline";
import a347 from "../../assets/pokemon/gen4/abomasnow/shiny_idle_8fps.gif?inline";
import a348 from "../../assets/pokemon/gen4/abomasnow/shiny_walk_8fps.gif?inline";
import a349 from "../../assets/pokemon/gen1/abra/default_idle_8fps.gif?inline";
import a350 from "../../assets/pokemon/gen1/abra/default_walk_8fps.gif?inline";
import a351 from "../../assets/pokemon/gen1/abra/shiny_idle_8fps.gif?inline";
import a352 from "../../assets/pokemon/gen1/abra/shiny_walk_8fps.gif?inline";
import a353 from "../../assets/pokemon/gen3/absol/default_idle_8fps.gif?inline";
import a354 from "../../assets/pokemon/gen3/absol/default_walk_8fps.gif?inline";
import a355 from "../../assets/pokemon/gen3/absol/shiny_idle_8fps.gif?inline";
import a356 from "../../assets/pokemon/gen3/absol/shiny_walk_8fps.gif?inline";
import a357 from "../../assets/pokemon/gen1/aerodactyl/default_idle_8fps.gif?inline";
import a358 from "../../assets/pokemon/gen1/aerodactyl/default_walk_8fps.gif?inline";
import a359 from "../../assets/pokemon/gen1/aerodactyl/shiny_idle_8fps.gif?inline";
import a360 from "../../assets/pokemon/gen1/aerodactyl/shiny_walk_8fps.gif?inline";
import a361 from "../../assets/pokemon/gen3/aggron/default_idle_8fps.gif?inline";
import a362 from "../../assets/pokemon/gen3/aggron/default_walk_8fps.gif?inline";
import a363 from "../../assets/pokemon/gen3/aggron/shiny_idle_8fps.gif?inline";
import a364 from "../../assets/pokemon/gen3/aggron/shiny_walk_8fps.gif?inline";
import a365 from "../../assets/pokemon/gen2/aipom/default_idle_8fps.gif?inline";
import a366 from "../../assets/pokemon/gen2/aipom/default_walk_8fps.gif?inline";
import a367 from "../../assets/pokemon/gen2/aipom/shiny_idle_8fps.gif?inline";
import a368 from "../../assets/pokemon/gen2/aipom/shiny_walk_8fps.gif?inline";
import a369 from "../../assets/pokemon/gen1/alakazam/default_idle_8fps.gif?inline";
import a370 from "../../assets/pokemon/gen1/alakazam/default_walk_8fps.gif?inline";
import a371 from "../../assets/pokemon/gen1/alakazam/shiny_idle_8fps.gif?inline";
import a372 from "../../assets/pokemon/gen1/alakazam/shiny_walk_8fps.gif?inline";
import a373 from "../../assets/pokemon/gen5/alomomola/default_idle_8fps.gif?inline";
import a374 from "../../assets/pokemon/gen5/alomomola/default_walk_8fps.gif?inline";
import a375 from "../../assets/pokemon/gen3/altaria/default_idle_8fps.gif?inline";
import a376 from "../../assets/pokemon/gen3/altaria/default_walk_8fps.gif?inline";
import a377 from "../../assets/pokemon/gen3/altaria/shiny_idle_8fps.gif?inline";
import a378 from "../../assets/pokemon/gen3/altaria/shiny_walk_8fps.gif?inline";
import a379 from "../../assets/pokemon/gen4/ambipom/default_idle_8fps.gif?inline";
import a380 from "../../assets/pokemon/gen4/ambipom/default_walk_8fps.gif?inline";
import a381 from "../../assets/pokemon/gen4/ambipom/default_walk_left_8fps.gif?inline";
import a382 from "../../assets/pokemon/gen4/ambipom/shiny_idle_8fps.gif?inline";
import a383 from "../../assets/pokemon/gen4/ambipom/shiny_walk_8fps.gif?inline";
import a384 from "../../assets/pokemon/gen4/ambipom/shiny_walk_left_8fps.gif?inline";
import a385 from "../../assets/pokemon/gen2/ampharos/default_idle_8fps.gif?inline";
import a386 from "../../assets/pokemon/gen2/ampharos/default_walk_8fps.gif?inline";
import a387 from "../../assets/pokemon/gen2/ampharos/shiny_idle_8fps.gif?inline";
import a388 from "../../assets/pokemon/gen2/ampharos/shiny_walk_8fps.gif?inline";
import a389 from "../../assets/pokemon/gen3/anorith/default_idle_8fps.gif?inline";
import a390 from "../../assets/pokemon/gen3/anorith/default_walk_8fps.gif?inline";
import a391 from "../../assets/pokemon/gen3/anorith/shiny_idle_8fps.gif?inline";
import a392 from "../../assets/pokemon/gen3/anorith/shiny_walk_8fps.gif?inline";
import a393 from "../../assets/pokemon/gen1/arbok/default_idle_8fps.gif?inline";
import a394 from "../../assets/pokemon/gen1/arbok/default_walk_8fps.gif?inline";
import a395 from "../../assets/pokemon/gen1/arbok/shiny_idle_8fps.gif?inline";
import a396 from "../../assets/pokemon/gen1/arbok/shiny_walk_8fps.gif?inline";
import a397 from "../../assets/pokemon/gen1/arcanine/default_idle_8fps.gif?inline";
import a398 from "../../assets/pokemon/gen1/arcanine/default_walk_8fps.gif?inline";
import a399 from "../../assets/pokemon/gen1/arcanine/shiny_idle_8fps.gif?inline";
import a400 from "../../assets/pokemon/gen1/arcanine/shiny_walk_8fps.gif?inline";
import a401 from "../../assets/pokemon/gen4/arceus/default_idle_8fps.gif?inline";
import a402 from "../../assets/pokemon/gen4/arceus/default_walk_8fps.gif?inline";
import a403 from "../../assets/pokemon/gen4/arceus/shiny_idle_8fps.gif?inline";
import a404 from "../../assets/pokemon/gen4/arceus/shiny_walk_8fps.gif?inline";
import a405 from "../../assets/pokemon/gen4/arceus_bug/default_idle_8fps.gif?inline";
import a406 from "../../assets/pokemon/gen4/arceus_bug/default_walk_8fps.gif?inline";
import a407 from "../../assets/pokemon/gen4/arceus_bug/shiny_idle_8fps.gif?inline";
import a408 from "../../assets/pokemon/gen4/arceus_bug/shiny_walk_8fps.gif?inline";
import a409 from "../../assets/pokemon/gen4/arceus_dark/default_idle_8fps.gif?inline";
import a410 from "../../assets/pokemon/gen4/arceus_dark/default_walk_8fps.gif?inline";
import a411 from "../../assets/pokemon/gen4/arceus_dark/shiny_idle_8fps.gif?inline";
import a412 from "../../assets/pokemon/gen4/arceus_dark/shiny_walk_8fps.gif?inline";
import a413 from "../../assets/pokemon/gen4/arceus_dragon/default_idle_8fps.gif?inline";
import a414 from "../../assets/pokemon/gen4/arceus_dragon/default_walk_8fps.gif?inline";
import a415 from "../../assets/pokemon/gen4/arceus_dragon/shiny_idle_8fps.gif?inline";
import a416 from "../../assets/pokemon/gen4/arceus_dragon/shiny_walk_8fps.gif?inline";
import a417 from "../../assets/pokemon/gen4/arceus_electric/default_idle_8fps.gif?inline";
import a418 from "../../assets/pokemon/gen4/arceus_electric/default_walk_8fps.gif?inline";
import a419 from "../../assets/pokemon/gen4/arceus_electric/shiny_idle_8fps.gif?inline";
import a420 from "../../assets/pokemon/gen4/arceus_electric/shiny_walk_8fps.gif?inline";
import a421 from "../../assets/pokemon/gen4/arceus_fighting/default_idle_8fps.gif?inline";
import a422 from "../../assets/pokemon/gen4/arceus_fighting/default_walk_8fps.gif?inline";
import a423 from "../../assets/pokemon/gen4/arceus_fighting/shiny_idle_8fps.gif?inline";
import a424 from "../../assets/pokemon/gen4/arceus_fighting/shiny_walk_8fps.gif?inline";
import a425 from "../../assets/pokemon/gen4/arceus_fire/default_idle_8fps.gif?inline";
import a426 from "../../assets/pokemon/gen4/arceus_fire/default_walk_8fps.gif?inline";
import a427 from "../../assets/pokemon/gen4/arceus_fire/shiny_idle_8fps.gif?inline";
import a428 from "../../assets/pokemon/gen4/arceus_fire/shiny_walk_8fps.gif?inline";
import a429 from "../../assets/pokemon/gen4/arceus_flying/default_idle_8fps.gif?inline";
import a430 from "../../assets/pokemon/gen4/arceus_flying/default_walk_8fps.gif?inline";
import a431 from "../../assets/pokemon/gen4/arceus_flying/shiny_idle_8fps.gif?inline";
import a432 from "../../assets/pokemon/gen4/arceus_flying/shiny_walk_8fps.gif?inline";
import a433 from "../../assets/pokemon/gen4/arceus_ghost/default_idle_8fps.gif?inline";
import a434 from "../../assets/pokemon/gen4/arceus_ghost/default_walk_8fps.gif?inline";
import a435 from "../../assets/pokemon/gen4/arceus_ghost/shiny_idle_8fps.gif?inline";
import a436 from "../../assets/pokemon/gen4/arceus_ghost/shiny_walk_8fps.gif?inline";
import a437 from "../../assets/pokemon/gen4/arceus_grass/default_idle_8fps.gif?inline";
import a438 from "../../assets/pokemon/gen4/arceus_grass/default_walk_8fps.gif?inline";
import a439 from "../../assets/pokemon/gen4/arceus_grass/shiny_idle_8fps.gif?inline";
import a440 from "../../assets/pokemon/gen4/arceus_grass/shiny_walk_8fps.gif?inline";
import a441 from "../../assets/pokemon/gen4/arceus_ground/default_idle_8fps.gif?inline";
import a442 from "../../assets/pokemon/gen4/arceus_ground/default_walk_8fps.gif?inline";
import a443 from "../../assets/pokemon/gen4/arceus_ground/shiny_idle_8fps.gif?inline";
import a444 from "../../assets/pokemon/gen4/arceus_ground/shiny_walk_8fps.gif?inline";
import a445 from "../../assets/pokemon/gen4/arceus_ice/default_idle_8fps.gif?inline";
import a446 from "../../assets/pokemon/gen4/arceus_ice/default_walk_8fps.gif?inline";
import a447 from "../../assets/pokemon/gen4/arceus_ice/shiny_idle_8fps.gif?inline";
import a448 from "../../assets/pokemon/gen4/arceus_ice/shiny_walk_8fps.gif?inline";
import a449 from "../../assets/pokemon/gen4/arceus_poison/default_idle_8fps.gif?inline";
import a450 from "../../assets/pokemon/gen4/arceus_poison/default_walk_8fps.gif?inline";
import a451 from "../../assets/pokemon/gen4/arceus_poison/shiny_idle_8fps.gif?inline";
import a452 from "../../assets/pokemon/gen4/arceus_poison/shiny_walk_8fps.gif?inline";
import a453 from "../../assets/pokemon/gen4/arceus_psychic/default_idle_8fps.gif?inline";
import a454 from "../../assets/pokemon/gen4/arceus_psychic/default_walk_8fps.gif?inline";
import a455 from "../../assets/pokemon/gen4/arceus_psychic/shiny_idle_8fps.gif?inline";
import a456 from "../../assets/pokemon/gen4/arceus_psychic/shiny_walk_8fps.gif?inline";
import a457 from "../../assets/pokemon/gen4/arceus_rock/default_idle_8fps.gif?inline";
import a458 from "../../assets/pokemon/gen4/arceus_rock/default_walk_8fps.gif?inline";
import a459 from "../../assets/pokemon/gen4/arceus_rock/shiny_idle_8fps.gif?inline";
import a460 from "../../assets/pokemon/gen4/arceus_rock/shiny_walk_8fps.gif?inline";
import a461 from "../../assets/pokemon/gen4/arceus_steel/default_idle_8fps.gif?inline";
import a462 from "../../assets/pokemon/gen4/arceus_steel/default_walk_8fps.gif?inline";
import a463 from "../../assets/pokemon/gen4/arceus_steel/shiny_idle_8fps.gif?inline";
import a464 from "../../assets/pokemon/gen4/arceus_steel/shiny_walk_8fps.gif?inline";
import a465 from "../../assets/pokemon/gen4/arceus_water/default_idle_8fps.gif?inline";
import a466 from "../../assets/pokemon/gen4/arceus_water/default_walk_8fps.gif?inline";
import a467 from "../../assets/pokemon/gen4/arceus_water/shiny_idle_8fps.gif?inline";
import a468 from "../../assets/pokemon/gen4/arceus_water/shiny_walk_8fps.gif?inline";
import a469 from "../../assets/pokemon/gen2/ariados/default_idle_8fps.gif?inline";
import a470 from "../../assets/pokemon/gen2/ariados/default_walk_8fps.gif?inline";
import a471 from "../../assets/pokemon/gen2/ariados/shiny_idle_8fps.gif?inline";
import a472 from "../../assets/pokemon/gen2/ariados/shiny_walk_8fps.gif?inline";
import a473 from "../../assets/pokemon/gen3/armaldo/default_idle_8fps.gif?inline";
import a474 from "../../assets/pokemon/gen3/armaldo/default_walk_8fps.gif?inline";
import a475 from "../../assets/pokemon/gen3/armaldo/shiny_idle_8fps.gif?inline";
import a476 from "../../assets/pokemon/gen3/armaldo/shiny_walk_8fps.gif?inline";
import a477 from "../../assets/pokemon/gen3/aron/default_idle_8fps.gif?inline";
import a478 from "../../assets/pokemon/gen3/aron/default_walk_8fps.gif?inline";
import a479 from "../../assets/pokemon/gen3/aron/shiny_idle_8fps.gif?inline";
import a480 from "../../assets/pokemon/gen3/aron/shiny_walk_8fps.gif?inline";
import a481 from "../../assets/pokemon/gen1/articuno/default_idle_8fps.gif?inline";
import a482 from "../../assets/pokemon/gen1/articuno/default_walk_8fps.gif?inline";
import a483 from "../../assets/pokemon/gen1/articuno/shiny_idle_8fps.gif?inline";
import a484 from "../../assets/pokemon/gen1/articuno/shiny_walk_8fps.gif?inline";
import a485 from "../../assets/pokemon/gen5/audino/default_idle_8fps.gif?inline";
import a486 from "../../assets/pokemon/gen5/audino/default_walk_8fps.gif?inline";
import a487 from "../../assets/pokemon/gen5/axew/default_idle_8fps.gif?inline";
import a488 from "../../assets/pokemon/gen5/axew/default_walk_8fps.gif?inline";
import a489 from "../../assets/pokemon/gen4/azelf/default_idle_8fps.gif?inline";
import a490 from "../../assets/pokemon/gen4/azelf/default_walk_8fps.gif?inline";
import a491 from "../../assets/pokemon/gen4/azelf/shiny_idle_8fps.gif?inline";
import a492 from "../../assets/pokemon/gen4/azelf/shiny_walk_8fps.gif?inline";
import a493 from "../../assets/pokemon/gen2/azumarill/default_idle_8fps.gif?inline";
import a494 from "../../assets/pokemon/gen2/azumarill/default_walk_8fps.gif?inline";
import a495 from "../../assets/pokemon/gen2/azumarill/shiny_idle_8fps.gif?inline";
import a496 from "../../assets/pokemon/gen2/azumarill/shiny_walk_8fps.gif?inline";
import a497 from "../../assets/pokemon/gen3/azurill/default_idle_8fps.gif?inline";
import a498 from "../../assets/pokemon/gen3/azurill/default_walk_8fps.gif?inline";
import a499 from "../../assets/pokemon/gen3/azurill/shiny_idle_8fps.gif?inline";
import a500 from "../../assets/pokemon/gen3/azurill/shiny_walk_8fps.gif?inline";
import a501 from "../../assets/pokemon/gen3/bagon/default_idle_8fps.gif?inline";
import a502 from "../../assets/pokemon/gen3/bagon/default_walk_8fps.gif?inline";
import a503 from "../../assets/pokemon/gen3/bagon/shiny_idle_8fps.gif?inline";
import a504 from "../../assets/pokemon/gen3/bagon/shiny_walk_8fps.gif?inline";
import a505 from "../../assets/pokemon/gen3/baltoy/default_idle_8fps.gif?inline";
import a506 from "../../assets/pokemon/gen3/baltoy/default_walk_8fps.gif?inline";
import a507 from "../../assets/pokemon/gen3/baltoy/shiny_idle_8fps.gif?inline";
import a508 from "../../assets/pokemon/gen3/baltoy/shiny_walk_8fps.gif?inline";
import a509 from "../../assets/pokemon/gen3/banette/default_idle_8fps.gif?inline";
import a510 from "../../assets/pokemon/gen3/banette/default_walk_8fps.gif?inline";
import a511 from "../../assets/pokemon/gen3/banette/shiny_idle_8fps.gif?inline";
import a512 from "../../assets/pokemon/gen3/banette/shiny_walk_8fps.gif?inline";
import a513 from "../../assets/pokemon/gen3/barboach/default_idle_8fps.gif?inline";
import a514 from "../../assets/pokemon/gen3/barboach/default_walk_8fps.gif?inline";
import a515 from "../../assets/pokemon/gen3/barboach/shiny_idle_8fps.gif?inline";
import a516 from "../../assets/pokemon/gen3/barboach/shiny_walk_8fps.gif?inline";
import a517 from "../../assets/pokemon/gen5/basculin_blue_striped/default_idle_8fps.gif?inline";
import a518 from "../../assets/pokemon/gen5/basculin_blue_striped/default_walk_8fps.gif?inline";
import a519 from "../../assets/pokemon/gen5/basculin_red_striped/default_idle_8fps.gif?inline";
import a520 from "../../assets/pokemon/gen5/basculin_red_striped/default_walk_8fps.gif?inline";
import a521 from "../../assets/pokemon/gen4/bastiodon/default_idle_8fps.gif?inline";
import a522 from "../../assets/pokemon/gen4/bastiodon/default_walk_8fps.gif?inline";
import a523 from "../../assets/pokemon/gen4/bastiodon/shiny_idle_8fps.gif?inline";
import a524 from "../../assets/pokemon/gen4/bastiodon/shiny_walk_8fps.gif?inline";
import a525 from "../../assets/pokemon/gen2/bayleef/default_idle_8fps.gif?inline";
import a526 from "../../assets/pokemon/gen2/bayleef/default_walk_8fps.gif?inline";
import a527 from "../../assets/pokemon/gen2/bayleef/shiny_idle_8fps.gif?inline";
import a528 from "../../assets/pokemon/gen2/bayleef/shiny_walk_8fps.gif?inline";
import a529 from "../../assets/pokemon/gen3/beautifly/default_idle_8fps.gif?inline";
import a530 from "../../assets/pokemon/gen3/beautifly/default_walk_8fps.gif?inline";
import a531 from "../../assets/pokemon/gen3/beautifly/shiny_idle_8fps.gif?inline";
import a532 from "../../assets/pokemon/gen3/beautifly/shiny_walk_8fps.gif?inline";
import a533 from "../../assets/pokemon/gen1/beedrill/default_idle_8fps.gif?inline";
import a534 from "../../assets/pokemon/gen1/beedrill/default_walk_8fps.gif?inline";
import a535 from "../../assets/pokemon/gen1/beedrill/shiny_idle_8fps.gif?inline";
import a536 from "../../assets/pokemon/gen1/beedrill/shiny_walk_8fps.gif?inline";
import a537 from "../../assets/pokemon/gen3/beldum/default_idle_8fps.gif?inline";
import a538 from "../../assets/pokemon/gen3/beldum/default_walk_8fps.gif?inline";
import a539 from "../../assets/pokemon/gen3/beldum/shiny_idle_8fps.gif?inline";
import a540 from "../../assets/pokemon/gen3/beldum/shiny_walk_8fps.gif?inline";
import a541 from "../../assets/pokemon/gen2/bellossom/default_idle_8fps.gif?inline";
import a542 from "../../assets/pokemon/gen2/bellossom/default_walk_8fps.gif?inline";
import a543 from "../../assets/pokemon/gen2/bellossom/shiny_idle_8fps.gif?inline";
import a544 from "../../assets/pokemon/gen2/bellossom/shiny_walk_8fps.gif?inline";
import a545 from "../../assets/pokemon/gen1/bellsprout/default_idle_8fps.gif?inline";
import a546 from "../../assets/pokemon/gen1/bellsprout/default_walk_8fps.gif?inline";
import a547 from "../../assets/pokemon/gen1/bellsprout/shiny_idle_8fps.gif?inline";
import a548 from "../../assets/pokemon/gen1/bellsprout/shiny_walk_8fps.gif?inline";
import a549 from "../../assets/pokemon/gen4/bibarel/default_idle_8fps.gif?inline";
import a550 from "../../assets/pokemon/gen4/bibarel/default_walk_8fps.gif?inline";
import a551 from "../../assets/pokemon/gen4/bibarel/shiny_idle_8fps.gif?inline";
import a552 from "../../assets/pokemon/gen4/bibarel/shiny_walk_8fps.gif?inline";
import a553 from "../../assets/pokemon/gen4/bidoof/default_idle_8fps.gif?inline";
import a554 from "../../assets/pokemon/gen4/bidoof/default_walk_8fps.gif?inline";
import a555 from "../../assets/pokemon/gen4/bidoof/shiny_idle_8fps.gif?inline";
import a556 from "../../assets/pokemon/gen4/bidoof/shiny_walk_8fps.gif?inline";
import a557 from "../../assets/pokemon/gen1/blastoise/default_idle_8fps.gif?inline";
import a558 from "../../assets/pokemon/gen1/blastoise/default_walk_8fps.gif?inline";
import a559 from "../../assets/pokemon/gen1/blastoise/shiny_idle_8fps.gif?inline";
import a560 from "../../assets/pokemon/gen1/blastoise/shiny_walk_8fps.gif?inline";
import a561 from "../../assets/pokemon/gen3/blaziken/default_idle_8fps.gif?inline";
import a562 from "../../assets/pokemon/gen3/blaziken/default_walk_8fps.gif?inline";
import a563 from "../../assets/pokemon/gen3/blaziken/shiny_idle_8fps.gif?inline";
import a564 from "../../assets/pokemon/gen3/blaziken/shiny_walk_8fps.gif?inline";
import a565 from "../../assets/pokemon/gen2/blissey/default_idle_8fps.gif?inline";
import a566 from "../../assets/pokemon/gen2/blissey/default_walk_8fps.gif?inline";
import a567 from "../../assets/pokemon/gen2/blissey/shiny_idle_8fps.gif?inline";
import a568 from "../../assets/pokemon/gen2/blissey/shiny_walk_8fps.gif?inline";
import a569 from "../../assets/pokemon/gen5/boldore/default_idle_8fps.gif?inline";
import a570 from "../../assets/pokemon/gen5/boldore/default_walk_8fps.gif?inline";
import a571 from "../../assets/pokemon/gen4/bonsly/default_idle_8fps.gif?inline";
import a572 from "../../assets/pokemon/gen4/bonsly/default_walk_8fps.gif?inline";
import a573 from "../../assets/pokemon/gen4/bonsly/shiny_idle_8fps.gif?inline";
import a574 from "../../assets/pokemon/gen4/bonsly/shiny_walk_8fps.gif?inline";
import a575 from "../../assets/pokemon/gen5/bouffalant/default_idle_8fps.gif?inline";
import a576 from "../../assets/pokemon/gen5/bouffalant/default_walk_8fps.gif?inline";
import a577 from "../../assets/pokemon/gen5/braviary/default_idle_8fps.gif?inline";
import a578 from "../../assets/pokemon/gen5/braviary/default_walk_8fps.gif?inline";
import a579 from "../../assets/pokemon/gen3/breloom/default_idle_8fps.gif?inline";
import a580 from "../../assets/pokemon/gen3/breloom/default_walk_8fps.gif?inline";
import a581 from "../../assets/pokemon/gen3/breloom/shiny_idle_8fps.gif?inline";
import a582 from "../../assets/pokemon/gen3/breloom/shiny_walk_8fps.gif?inline";
import a583 from "../../assets/pokemon/gen4/bronzong/default_idle_8fps.gif?inline";
import a584 from "../../assets/pokemon/gen4/bronzong/default_walk_8fps.gif?inline";
import a585 from "../../assets/pokemon/gen4/bronzong/shiny_idle_8fps.gif?inline";
import a586 from "../../assets/pokemon/gen4/bronzong/shiny_walk_8fps.gif?inline";
import a587 from "../../assets/pokemon/gen4/bronzor/default_idle_8fps.gif?inline";
import a588 from "../../assets/pokemon/gen4/bronzor/default_walk_8fps.gif?inline";
import a589 from "../../assets/pokemon/gen4/bronzor/shiny_idle_8fps.gif?inline";
import a590 from "../../assets/pokemon/gen4/bronzor/shiny_walk_8fps.gif?inline";
import a591 from "../../assets/pokemon/gen4/budew/default_idle_8fps.gif?inline";
import a592 from "../../assets/pokemon/gen4/budew/default_walk_8fps.gif?inline";
import a593 from "../../assets/pokemon/gen4/budew/shiny_idle_8fps.gif?inline";
import a594 from "../../assets/pokemon/gen4/budew/shiny_walk_8fps.gif?inline";
import a595 from "../../assets/pokemon/gen4/buizel/default_idle_8fps.gif?inline";
import a596 from "../../assets/pokemon/gen4/buizel/default_walk_8fps.gif?inline";
import a597 from "../../assets/pokemon/gen4/buizel/shiny_idle_8fps.gif?inline";
import a598 from "../../assets/pokemon/gen4/buizel/shiny_walk_8fps.gif?inline";
import a599 from "../../assets/pokemon/gen1/bulbasaur/default_idle_8fps.gif?inline";
import a600 from "../../assets/pokemon/gen1/bulbasaur/default_walk_8fps.gif?inline";
import a601 from "../../assets/pokemon/gen1/bulbasaur/shiny_idle_8fps.gif?inline";
import a602 from "../../assets/pokemon/gen1/bulbasaur/shiny_walk_8fps.gif?inline";
import a603 from "../../assets/pokemon/gen4/buneary/default_idle_8fps.gif?inline";
import a604 from "../../assets/pokemon/gen4/buneary/default_walk_8fps.gif?inline";
import a605 from "../../assets/pokemon/gen4/buneary/default_walk_left_8fps.gif?inline";
import a606 from "../../assets/pokemon/gen4/buneary/shiny_idle_8fps.gif?inline";
import a607 from "../../assets/pokemon/gen4/buneary/shiny_walk_8fps.gif?inline";
import a608 from "../../assets/pokemon/gen4/buneary/shiny_walk_left_8fps.gif?inline";
import a609 from "../../assets/pokemon/gen4/burmy_plant/default_idle_8fps.gif?inline";
import a610 from "../../assets/pokemon/gen4/burmy_plant/default_walk_8fps.gif?inline";
import a611 from "../../assets/pokemon/gen4/burmy_plant/shiny_idle_8fps.gif?inline";
import a612 from "../../assets/pokemon/gen4/burmy_plant/shiny_walk_8fps.gif?inline";
import a613 from "../../assets/pokemon/gen4/burmy_sandy/default_idle_8fps.gif?inline";
import a614 from "../../assets/pokemon/gen4/burmy_sandy/default_walk_8fps.gif?inline";
import a615 from "../../assets/pokemon/gen4/burmy_sandy/shiny_idle_8fps.gif?inline";
import a616 from "../../assets/pokemon/gen4/burmy_sandy/shiny_walk_8fps.gif?inline";
import a617 from "../../assets/pokemon/gen4/burmy_trash/default_idle_8fps.gif?inline";
import a618 from "../../assets/pokemon/gen4/burmy_trash/default_walk_8fps.gif?inline";
import a619 from "../../assets/pokemon/gen4/burmy_trash/shiny_idle_8fps.gif?inline";
import a620 from "../../assets/pokemon/gen4/burmy_trash/shiny_walk_8fps.gif?inline";
import a621 from "../../assets/pokemon/gen1/butterfree/default_idle_8fps.gif?inline";
import a622 from "../../assets/pokemon/gen1/butterfree/default_walk_8fps.gif?inline";
import a623 from "../../assets/pokemon/gen1/butterfree/shiny_idle_8fps.gif?inline";
import a624 from "../../assets/pokemon/gen1/butterfree/shiny_walk_8fps.gif?inline";
import a625 from "../../assets/pokemon/gen3/cacnea/default_idle_8fps.gif?inline";
import a626 from "../../assets/pokemon/gen3/cacnea/default_walk_8fps.gif?inline";
import a627 from "../../assets/pokemon/gen3/cacnea/shiny_idle_8fps.gif?inline";
import a628 from "../../assets/pokemon/gen3/cacnea/shiny_walk_8fps.gif?inline";
import a629 from "../../assets/pokemon/gen3/cacturne/default_idle_8fps.gif?inline";
import a630 from "../../assets/pokemon/gen3/cacturne/default_walk_8fps.gif?inline";
import a631 from "../../assets/pokemon/gen3/cacturne/shiny_idle_8fps.gif?inline";
import a632 from "../../assets/pokemon/gen3/cacturne/shiny_walk_8fps.gif?inline";
import a633 from "../../assets/pokemon/gen3/camerupt/default_idle_8fps.gif?inline";
import a634 from "../../assets/pokemon/gen3/camerupt/default_walk_8fps.gif?inline";
import a635 from "../../assets/pokemon/gen3/camerupt/shiny_idle_8fps.gif?inline";
import a636 from "../../assets/pokemon/gen3/camerupt/shiny_walk_8fps.gif?inline";
import a637 from "../../assets/pokemon/gen4/carnivine/default_idle_8fps.gif?inline";
import a638 from "../../assets/pokemon/gen4/carnivine/default_walk_8fps.gif?inline";
import a639 from "../../assets/pokemon/gen4/carnivine/shiny_idle_8fps.gif?inline";
import a640 from "../../assets/pokemon/gen4/carnivine/shiny_walk_8fps.gif?inline";
import a641 from "../../assets/pokemon/gen3/carvanha/default_idle_8fps.gif?inline";
import a642 from "../../assets/pokemon/gen3/carvanha/default_walk_8fps.gif?inline";
import a643 from "../../assets/pokemon/gen3/carvanha/shiny_idle_8fps.gif?inline";
import a644 from "../../assets/pokemon/gen3/carvanha/shiny_walk_8fps.gif?inline";
import a645 from "../../assets/pokemon/gen3/cascoon/default_idle_8fps.gif?inline";
import a646 from "../../assets/pokemon/gen3/cascoon/default_walk_8fps.gif?inline";
import a647 from "../../assets/pokemon/gen3/cascoon/shiny_idle_8fps.gif?inline";
import a648 from "../../assets/pokemon/gen3/cascoon/shiny_walk_8fps.gif?inline";
import a649 from "../../assets/pokemon/gen3/castform/default_idle_8fps.gif?inline";
import a650 from "../../assets/pokemon/gen3/castform/default_walk_8fps.gif?inline";
import a651 from "../../assets/pokemon/gen3/castform/shiny_idle_8fps.gif?inline";
import a652 from "../../assets/pokemon/gen3/castform/shiny_walk_8fps.gif?inline";
import a653 from "../../assets/pokemon/gen1/caterpie/default_idle_8fps.gif?inline";
import a654 from "../../assets/pokemon/gen1/caterpie/default_walk_8fps.gif?inline";
import a655 from "../../assets/pokemon/gen1/caterpie/shiny_idle_8fps.gif?inline";
import a656 from "../../assets/pokemon/gen1/caterpie/shiny_walk_8fps.gif?inline";
import a657 from "../../assets/pokemon/gen2/celebi/default_idle_8fps.gif?inline";
import a658 from "../../assets/pokemon/gen2/celebi/default_walk_8fps.gif?inline";
import a659 from "../../assets/pokemon/gen2/celebi/shiny_idle_8fps.gif?inline";
import a660 from "../../assets/pokemon/gen2/celebi/shiny_walk_8fps.gif?inline";
import a661 from "../../assets/pokemon/gen1/chansey/default_idle_8fps.gif?inline";
import a662 from "../../assets/pokemon/gen1/chansey/default_walk_8fps.gif?inline";
import a663 from "../../assets/pokemon/gen1/chansey/shiny_idle_8fps.gif?inline";
import a664 from "../../assets/pokemon/gen1/chansey/shiny_walk_8fps.gif?inline";
import a665 from "../../assets/pokemon/gen1/charizard/default_idle_8fps.gif?inline";
import a666 from "../../assets/pokemon/gen1/charizard/default_walk_8fps.gif?inline";
import a667 from "../../assets/pokemon/gen1/charizard/shiny_idle_8fps.gif?inline";
import a668 from "../../assets/pokemon/gen1/charizard/shiny_walk_8fps.gif?inline";
import a669 from "../../assets/pokemon/gen1/charmander/default_idle_8fps.gif?inline";
import a670 from "../../assets/pokemon/gen1/charmander/default_walk_8fps.gif?inline";
import a671 from "../../assets/pokemon/gen1/charmander/shiny_idle_8fps.gif?inline";
import a672 from "../../assets/pokemon/gen1/charmander/shiny_walk_8fps.gif?inline";
import a673 from "../../assets/pokemon/gen1/charmeleon/default_idle_8fps.gif?inline";
import a674 from "../../assets/pokemon/gen1/charmeleon/default_walk_8fps.gif?inline";
import a675 from "../../assets/pokemon/gen1/charmeleon/shiny_idle_8fps.gif?inline";
import a676 from "../../assets/pokemon/gen1/charmeleon/shiny_walk_8fps.gif?inline";
import a677 from "../../assets/pokemon/gen4/chatot/default_idle_8fps.gif?inline";
import a678 from "../../assets/pokemon/gen4/chatot/default_walk_8fps.gif?inline";
import a679 from "../../assets/pokemon/gen4/chatot/shiny_idle_8fps.gif?inline";
import a680 from "../../assets/pokemon/gen4/chatot/shiny_walk_8fps.gif?inline";
import a681 from "../../assets/pokemon/gen4/cherrim/default_idle_8fps.gif?inline";
import a682 from "../../assets/pokemon/gen4/cherrim/default_walk_8fps.gif?inline";
import a683 from "../../assets/pokemon/gen4/cherrim/shiny_idle_8fps.gif?inline";
import a684 from "../../assets/pokemon/gen4/cherrim/shiny_walk_8fps.gif?inline";
import a685 from "../../assets/pokemon/gen4/cherubi/default_idle_8fps.gif?inline";
import a686 from "../../assets/pokemon/gen4/cherubi/default_walk_8fps.gif?inline";
import a687 from "../../assets/pokemon/gen4/cherubi/shiny_idle_8fps.gif?inline";
import a688 from "../../assets/pokemon/gen4/cherubi/shiny_walk_8fps.gif?inline";
import a689 from "../../assets/pokemon/gen2/chikorita/default_idle_8fps.gif?inline";
import a690 from "../../assets/pokemon/gen2/chikorita/default_walk_8fps.gif?inline";
import a691 from "../../assets/pokemon/gen2/chikorita/shiny_idle_8fps.gif?inline";
import a692 from "../../assets/pokemon/gen2/chikorita/shiny_walk_8fps.gif?inline";
import a693 from "../../assets/pokemon/gen4/chimchar/default_idle_8fps.gif?inline";
import a694 from "../../assets/pokemon/gen4/chimchar/default_walk_8fps.gif?inline";
import a695 from "../../assets/pokemon/gen4/chimchar/shiny_idle_8fps.gif?inline";
import a696 from "../../assets/pokemon/gen4/chimchar/shiny_walk_8fps.gif?inline";
import a697 from "../../assets/pokemon/gen3/chimecho/default_idle_8fps.gif?inline";
import a698 from "../../assets/pokemon/gen3/chimecho/default_walk_8fps.gif?inline";
import a699 from "../../assets/pokemon/gen3/chimecho/shiny_idle_8fps.gif?inline";
import a700 from "../../assets/pokemon/gen3/chimecho/shiny_walk_8fps.gif?inline";
import a701 from "../../assets/pokemon/gen2/chinchou/default_idle_8fps.gif?inline";
import a702 from "../../assets/pokemon/gen2/chinchou/default_walk_8fps.gif?inline";
import a703 from "../../assets/pokemon/gen2/chinchou/shiny_idle_8fps.gif?inline";
import a704 from "../../assets/pokemon/gen2/chinchou/shiny_walk_8fps.gif?inline";
import a705 from "../../assets/pokemon/gen4/chingling/default_idle_8fps.gif?inline";
import a706 from "../../assets/pokemon/gen4/chingling/default_walk_8fps.gif?inline";
import a707 from "../../assets/pokemon/gen4/chingling/shiny_idle_8fps.gif?inline";
import a708 from "../../assets/pokemon/gen4/chingling/shiny_walk_8fps.gif?inline";
import a709 from "../../assets/pokemon/gen3/clamperl/default_idle_8fps.gif?inline";
import a710 from "../../assets/pokemon/gen3/clamperl/default_walk_8fps.gif?inline";
import a711 from "../../assets/pokemon/gen3/clamperl/shiny_idle_8fps.gif?inline";
import a712 from "../../assets/pokemon/gen3/clamperl/shiny_walk_8fps.gif?inline";
import a713 from "../../assets/pokemon/gen3/claydol/default_idle_8fps.gif?inline";
import a714 from "../../assets/pokemon/gen3/claydol/default_walk_8fps.gif?inline";
import a715 from "../../assets/pokemon/gen3/claydol/shiny_idle_8fps.gif?inline";
import a716 from "../../assets/pokemon/gen3/claydol/shiny_walk_8fps.gif?inline";
import a717 from "../../assets/pokemon/gen1/clefable/default_idle_8fps.gif?inline";
import a718 from "../../assets/pokemon/gen1/clefable/default_walk_8fps.gif?inline";
import a719 from "../../assets/pokemon/gen1/clefable/shiny_idle_8fps.gif?inline";
import a720 from "../../assets/pokemon/gen1/clefable/shiny_walk_8fps.gif?inline";
import a721 from "../../assets/pokemon/gen1/clefairy/default_idle_8fps.gif?inline";
import a722 from "../../assets/pokemon/gen1/clefairy/default_walk_8fps.gif?inline";
import a723 from "../../assets/pokemon/gen1/clefairy/shiny_idle_8fps.gif?inline";
import a724 from "../../assets/pokemon/gen1/clefairy/shiny_walk_8fps.gif?inline";
import a725 from "../../assets/pokemon/gen2/cleffa/default_idle_8fps.gif?inline";
import a726 from "../../assets/pokemon/gen2/cleffa/default_walk_8fps.gif?inline";
import a727 from "../../assets/pokemon/gen2/cleffa/shiny_idle_8fps.gif?inline";
import a728 from "../../assets/pokemon/gen2/cleffa/shiny_walk_8fps.gif?inline";
import a729 from "../../assets/pokemon/gen1/cloyster/default_idle_8fps.gif?inline";
import a730 from "../../assets/pokemon/gen1/cloyster/default_walk_8fps.gif?inline";
import a731 from "../../assets/pokemon/gen1/cloyster/shiny_idle_8fps.gif?inline";
import a732 from "../../assets/pokemon/gen1/cloyster/shiny_walk_8fps.gif?inline";
import a733 from "../../assets/pokemon/gen5/cobalion/default_idle_8fps.gif?inline";
import a734 from "../../assets/pokemon/gen5/cobalion/default_walk_8fps.gif?inline";
import a735 from "../../assets/pokemon/gen4/combee_female/default_idle_8fps.gif?inline";
import a736 from "../../assets/pokemon/gen4/combee_female/default_walk_8fps.gif?inline";
import a737 from "../../assets/pokemon/gen4/combee_female/shiny_idle_8fps.gif?inline";
import a738 from "../../assets/pokemon/gen4/combee_female/shiny_walk_8fps.gif?inline";
import a739 from "../../assets/pokemon/gen4/combee_male/default_idle_8fps.gif?inline";
import a740 from "../../assets/pokemon/gen4/combee_male/default_walk_8fps.gif?inline";
import a741 from "../../assets/pokemon/gen4/combee_male/shiny_idle_8fps.gif?inline";
import a742 from "../../assets/pokemon/gen4/combee_male/shiny_walk_8fps.gif?inline";
import a743 from "../../assets/pokemon/gen3/combusken/default_idle_8fps.gif?inline";
import a744 from "../../assets/pokemon/gen3/combusken/default_walk_8fps.gif?inline";
import a745 from "../../assets/pokemon/gen3/combusken/shiny_idle_8fps.gif?inline";
import a746 from "../../assets/pokemon/gen3/combusken/shiny_walk_8fps.gif?inline";
import a747 from "../../assets/pokemon/gen3/corphish/default_idle_8fps.gif?inline";
import a748 from "../../assets/pokemon/gen3/corphish/default_walk_8fps.gif?inline";
import a749 from "../../assets/pokemon/gen3/corphish/shiny_idle_8fps.gif?inline";
import a750 from "../../assets/pokemon/gen3/corphish/shiny_walk_8fps.gif?inline";
import a751 from "../../assets/pokemon/gen2/corsola/default_idle_8fps.gif?inline";
import a752 from "../../assets/pokemon/gen2/corsola/default_walk_8fps.gif?inline";
import a753 from "../../assets/pokemon/gen2/corsola/shiny_idle_8fps.gif?inline";
import a754 from "../../assets/pokemon/gen2/corsola/shiny_walk_8fps.gif?inline";
import a755 from "../../assets/pokemon/gen5/cottonee/default_idle_8fps.gif?inline";
import a756 from "../../assets/pokemon/gen5/cottonee/default_walk_8fps.gif?inline";
import a757 from "../../assets/pokemon/gen3/cradily/default_idle_8fps.gif?inline";
import a758 from "../../assets/pokemon/gen3/cradily/default_walk_8fps.gif?inline";
import a759 from "../../assets/pokemon/gen3/cradily/shiny_idle_8fps.gif?inline";
import a760 from "../../assets/pokemon/gen3/cradily/shiny_walk_8fps.gif?inline";
import a761 from "../../assets/pokemon/gen4/cranidos/default_idle_8fps.gif?inline";
import a762 from "../../assets/pokemon/gen4/cranidos/default_walk_8fps.gif?inline";
import a763 from "../../assets/pokemon/gen4/cranidos/shiny_idle_8fps.gif?inline";
import a764 from "../../assets/pokemon/gen4/cranidos/shiny_walk_8fps.gif?inline";
import a765 from "../../assets/pokemon/gen3/crawdaunt/default_idle_8fps.gif?inline";
import a766 from "../../assets/pokemon/gen3/crawdaunt/default_walk_8fps.gif?inline";
import a767 from "../../assets/pokemon/gen3/crawdaunt/shiny_idle_8fps.gif?inline";
import a768 from "../../assets/pokemon/gen3/crawdaunt/shiny_walk_8fps.gif?inline";
import a769 from "../../assets/pokemon/gen4/cresselia/default_idle_8fps.gif?inline";
import a770 from "../../assets/pokemon/gen4/cresselia/default_walk_8fps.gif?inline";
import a771 from "../../assets/pokemon/gen4/cresselia/shiny_idle_8fps.gif?inline";
import a772 from "../../assets/pokemon/gen4/cresselia/shiny_walk_8fps.gif?inline";
import a773 from "../../assets/pokemon/gen4/croagunk/default_idle_8fps.gif?inline";
import a774 from "../../assets/pokemon/gen4/croagunk/default_walk_8fps.gif?inline";
import a775 from "../../assets/pokemon/gen4/croagunk/shiny_idle_8fps.gif?inline";
import a776 from "../../assets/pokemon/gen4/croagunk/shiny_walk_8fps.gif?inline";
import a777 from "../../assets/pokemon/gen2/crobat/default_idle_8fps.gif?inline";
import a778 from "../../assets/pokemon/gen2/crobat/default_walk_8fps.gif?inline";
import a779 from "../../assets/pokemon/gen2/crobat/shiny_idle_8fps.gif?inline";
import a780 from "../../assets/pokemon/gen2/crobat/shiny_walk_8fps.gif?inline";
import a781 from "../../assets/pokemon/gen2/croconaw/default_idle_8fps.gif?inline";
import a782 from "../../assets/pokemon/gen2/croconaw/default_walk_8fps.gif?inline";
import a783 from "../../assets/pokemon/gen2/croconaw/shiny_idle_8fps.gif?inline";
import a784 from "../../assets/pokemon/gen2/croconaw/shiny_walk_8fps.gif?inline";
import a785 from "../../assets/pokemon/gen5/crustle/default_idle_8fps.gif?inline";
import a786 from "../../assets/pokemon/gen5/crustle/default_walk_8fps.gif?inline";
import a787 from "../../assets/pokemon/gen5/cubchoo/default_idle_8fps.gif?inline";
import a788 from "../../assets/pokemon/gen5/cubchoo/default_walk_8fps.gif?inline";
import a789 from "../../assets/pokemon/gen1/cubone/default_idle_8fps.gif?inline";
import a790 from "../../assets/pokemon/gen1/cubone/default_walk_8fps.gif?inline";
import a791 from "../../assets/pokemon/gen1/cubone/shiny_idle_8fps.gif?inline";
import a792 from "../../assets/pokemon/gen1/cubone/shiny_walk_8fps.gif?inline";
import a793 from "../../assets/pokemon/gen2/cyndaquil/default_idle_8fps.gif?inline";
import a794 from "../../assets/pokemon/gen2/cyndaquil/default_walk_8fps.gif?inline";
import a795 from "../../assets/pokemon/gen2/cyndaquil/shiny_idle_8fps.gif?inline";
import a796 from "../../assets/pokemon/gen2/cyndaquil/shiny_walk_8fps.gif?inline";
import a797 from "../../assets/pokemon/gen4/darkrai/default_idle_8fps.gif?inline";
import a798 from "../../assets/pokemon/gen4/darkrai/default_walk_8fps.gif?inline";
import a799 from "../../assets/pokemon/gen4/darkrai/shiny_idle_8fps.gif?inline";
import a800 from "../../assets/pokemon/gen4/darkrai/shiny_walk_8fps.gif?inline";
import a801 from "../../assets/pokemon/gen5/deerling_autumn/default_idle_8fps.gif?inline";
import a802 from "../../assets/pokemon/gen5/deerling_autumn/default_walk_8fps.gif?inline";
import a803 from "../../assets/pokemon/gen5/deerling_spring/default_idle_8fps.gif?inline";
import a804 from "../../assets/pokemon/gen5/deerling_spring/default_walk_8fps.gif?inline";
import a805 from "../../assets/pokemon/gen5/deerling_summer/default_idle_8fps.gif?inline";
import a806 from "../../assets/pokemon/gen5/deerling_summer/default_walk_8fps.gif?inline";
import a807 from "../../assets/pokemon/gen5/deerling_winter/default_idle_8fps.gif?inline";
import a808 from "../../assets/pokemon/gen5/deerling_winter/default_walk_8fps.gif?inline";
import a809 from "../../assets/pokemon/gen3/delcatty/default_idle_8fps.gif?inline";
import a810 from "../../assets/pokemon/gen3/delcatty/default_walk_8fps.gif?inline";
import a811 from "../../assets/pokemon/gen3/delcatty/shiny_idle_8fps.gif?inline";
import a812 from "../../assets/pokemon/gen3/delcatty/shiny_walk_8fps.gif?inline";
import a813 from "../../assets/pokemon/gen2/delibird/default_idle_8fps.gif?inline";
import a814 from "../../assets/pokemon/gen2/delibird/default_walk_8fps.gif?inline";
import a815 from "../../assets/pokemon/gen2/delibird/shiny_idle_8fps.gif?inline";
import a816 from "../../assets/pokemon/gen2/delibird/shiny_walk_8fps.gif?inline";
import a817 from "../../assets/pokemon/gen3/deoxys/default_idle_8fps.gif?inline";
import a818 from "../../assets/pokemon/gen3/deoxys/default_walk_8fps.gif?inline";
import a819 from "../../assets/pokemon/gen3/deoxys/default_walk_left_8fps.gif?inline";
import a820 from "../../assets/pokemon/gen3/deoxys/shiny_idle_8fps.gif?inline";
import a821 from "../../assets/pokemon/gen3/deoxys/shiny_walk_8fps.gif?inline";
import a822 from "../../assets/pokemon/gen3/deoxys/shiny_walk_left_8fps.gif?inline";
import a823 from "../../assets/pokemon/gen3/deoxys_attack/default_idle_8fps.gif?inline";
import a824 from "../../assets/pokemon/gen3/deoxys_attack/default_walk_8fps.gif?inline";
import a825 from "../../assets/pokemon/gen3/deoxys_attack/default_walk_left_8fps.gif?inline";
import a826 from "../../assets/pokemon/gen3/deoxys_attack/shiny_idle_8fps.gif?inline";
import a827 from "../../assets/pokemon/gen3/deoxys_attack/shiny_walk_8fps.gif?inline";
import a828 from "../../assets/pokemon/gen3/deoxys_attack/shiny_walk_left_8fps.gif?inline";
import a829 from "../../assets/pokemon/gen3/deoxys_defense/default_idle_8fps.gif?inline";
import a830 from "../../assets/pokemon/gen3/deoxys_defense/default_walk_8fps.gif?inline";
import a831 from "../../assets/pokemon/gen3/deoxys_defense/shiny_idle_8fps.gif?inline";
import a832 from "../../assets/pokemon/gen3/deoxys_defense/shiny_walk_8fps.gif?inline";
import a833 from "../../assets/pokemon/gen3/deoxys_speed/default_idle_8fps.gif?inline";
import a834 from "../../assets/pokemon/gen3/deoxys_speed/default_walk_8fps.gif?inline";
import a835 from "../../assets/pokemon/gen3/deoxys_speed/default_walk_left_8fps.gif?inline";
import a836 from "../../assets/pokemon/gen3/deoxys_speed/shiny_idle_8fps.gif?inline";
import a837 from "../../assets/pokemon/gen3/deoxys_speed/shiny_walk_8fps.gif?inline";
import a838 from "../../assets/pokemon/gen3/deoxys_speed/shiny_walk_left_8fps.gif?inline";
import a839 from "../../assets/pokemon/gen1/dewgong/default_idle_8fps.gif?inline";
import a840 from "../../assets/pokemon/gen1/dewgong/default_walk_8fps.gif?inline";
import a841 from "../../assets/pokemon/gen1/dewgong/shiny_idle_8fps.gif?inline";
import a842 from "../../assets/pokemon/gen1/dewgong/shiny_walk_8fps.gif?inline";
import a843 from "../../assets/pokemon/gen4/dialga/default_idle_8fps.gif?inline";
import a844 from "../../assets/pokemon/gen4/dialga/default_walk_8fps.gif?inline";
import a845 from "../../assets/pokemon/gen4/dialga/shiny_idle_8fps.gif?inline";
import a846 from "../../assets/pokemon/gen4/dialga/shiny_walk_8fps.gif?inline";
import a847 from "../../assets/pokemon/gen1/diglett/default_idle_8fps.gif?inline";
import a848 from "../../assets/pokemon/gen1/diglett/default_walk_8fps.gif?inline";
import a849 from "../../assets/pokemon/gen1/diglett/shiny_idle_8fps.gif?inline";
import a850 from "../../assets/pokemon/gen1/diglett/shiny_walk_8fps.gif?inline";
import a851 from "../../assets/pokemon/gen1/ditto/default_idle_8fps.gif?inline";
import a852 from "../../assets/pokemon/gen1/ditto/default_walk_8fps.gif?inline";
import a853 from "../../assets/pokemon/gen1/ditto/shiny_idle_8fps.gif?inline";
import a854 from "../../assets/pokemon/gen1/ditto/shiny_walk_8fps.gif?inline";
import a855 from "../../assets/pokemon/gen1/dodrio/default_idle_8fps.gif?inline";
import a856 from "../../assets/pokemon/gen1/dodrio/default_walk_8fps.gif?inline";
import a857 from "../../assets/pokemon/gen1/dodrio/shiny_idle_8fps.gif?inline";
import a858 from "../../assets/pokemon/gen1/dodrio/shiny_walk_8fps.gif?inline";
import a859 from "../../assets/pokemon/gen1/doduo/default_idle_8fps.gif?inline";
import a860 from "../../assets/pokemon/gen1/doduo/default_walk_8fps.gif?inline";
import a861 from "../../assets/pokemon/gen1/doduo/shiny_idle_8fps.gif?inline";
import a862 from "../../assets/pokemon/gen1/doduo/shiny_walk_8fps.gif?inline";
import a863 from "../../assets/pokemon/gen2/donphan/default_idle_8fps.gif?inline";
import a864 from "../../assets/pokemon/gen2/donphan/default_walk_8fps.gif?inline";
import a865 from "../../assets/pokemon/gen2/donphan/shiny_idle_8fps.gif?inline";
import a866 from "../../assets/pokemon/gen2/donphan/shiny_walk_8fps.gif?inline";
import a867 from "../../assets/pokemon/gen1/dragonair/default_idle_8fps.gif?inline";
import a868 from "../../assets/pokemon/gen1/dragonair/default_walk_8fps.gif?inline";
import a869 from "../../assets/pokemon/gen1/dragonair/shiny_idle_8fps.gif?inline";
import a870 from "../../assets/pokemon/gen1/dragonair/shiny_walk_8fps.gif?inline";
import a871 from "../../assets/pokemon/gen1/dragonite/default_idle_8fps.gif?inline";
import a872 from "../../assets/pokemon/gen1/dragonite/default_walk_8fps.gif?inline";
import a873 from "../../assets/pokemon/gen1/dragonite/shiny_idle_8fps.gif?inline";
import a874 from "../../assets/pokemon/gen1/dragonite/shiny_walk_8fps.gif?inline";
import a875 from "../../assets/pokemon/gen4/drapion/default_idle_8fps.gif?inline";
import a876 from "../../assets/pokemon/gen4/drapion/default_walk_8fps.gif?inline";
import a877 from "../../assets/pokemon/gen4/drapion/shiny_idle_8fps.gif?inline";
import a878 from "../../assets/pokemon/gen4/drapion/shiny_walk_8fps.gif?inline";
import a879 from "../../assets/pokemon/gen1/dratini/default_idle_8fps.gif?inline";
import a880 from "../../assets/pokemon/gen1/dratini/default_walk_8fps.gif?inline";
import a881 from "../../assets/pokemon/gen1/dratini/shiny_idle_8fps.gif?inline";
import a882 from "../../assets/pokemon/gen1/dratini/shiny_walk_8fps.gif?inline";
import a883 from "../../assets/pokemon/gen4/drifblim/default_idle_8fps.gif?inline";
import a884 from "../../assets/pokemon/gen4/drifblim/default_walk_8fps.gif?inline";
import a885 from "../../assets/pokemon/gen4/drifblim/shiny_idle_8fps.gif?inline";
import a886 from "../../assets/pokemon/gen4/drifblim/shiny_walk_8fps.gif?inline";
import a887 from "../../assets/pokemon/gen4/drifloon/default_idle_8fps.gif?inline";
import a888 from "../../assets/pokemon/gen4/drifloon/default_walk_8fps.gif?inline";
import a889 from "../../assets/pokemon/gen4/drifloon/shiny_idle_8fps.gif?inline";
import a890 from "../../assets/pokemon/gen4/drifloon/shiny_walk_8fps.gif?inline";
import a891 from "../../assets/pokemon/gen5/drilbur/default_idle_8fps.gif?inline";
import a892 from "../../assets/pokemon/gen5/drilbur/default_walk_8fps.gif?inline";
import a893 from "../../assets/pokemon/gen5/drilbur/default_walk_left_8fps.gif?inline";
import a894 from "../../assets/pokemon/gen1/drowzee/default_idle_8fps.gif?inline";
import a895 from "../../assets/pokemon/gen1/drowzee/default_walk_8fps.gif?inline";
import a896 from "../../assets/pokemon/gen1/drowzee/shiny_idle_8fps.gif?inline";
import a897 from "../../assets/pokemon/gen1/drowzee/shiny_walk_8fps.gif?inline";
import a898 from "../../assets/pokemon/gen5/druddigon/default_idle_8fps.gif?inline";
import a899 from "../../assets/pokemon/gen5/druddigon/default_walk_8fps.gif?inline";
import a900 from "../../assets/pokemon/gen5/ducklett/default_idle_8fps.gif?inline";
import a901 from "../../assets/pokemon/gen5/ducklett/default_walk_8fps.gif?inline";
import a902 from "../../assets/pokemon/gen1/dugtrio/default_idle_8fps.gif?inline";
import a903 from "../../assets/pokemon/gen1/dugtrio/default_walk_8fps.gif?inline";
import a904 from "../../assets/pokemon/gen1/dugtrio/shiny_idle_8fps.gif?inline";
import a905 from "../../assets/pokemon/gen1/dugtrio/shiny_walk_8fps.gif?inline";
import a906 from "../../assets/pokemon/gen2/dunsparce/default_idle_8fps.gif?inline";
import a907 from "../../assets/pokemon/gen2/dunsparce/default_walk_8fps.gif?inline";
import a908 from "../../assets/pokemon/gen2/dunsparce/shiny_idle_8fps.gif?inline";
import a909 from "../../assets/pokemon/gen2/dunsparce/shiny_walk_8fps.gif?inline";
import a910 from "../../assets/pokemon/gen5/duosion/default_idle_8fps.gif?inline";
import a911 from "../../assets/pokemon/gen5/duosion/default_walk_8fps.gif?inline";
import a912 from "../../assets/pokemon/gen5/durant/default_idle_8fps.gif?inline";
import a913 from "../../assets/pokemon/gen5/durant/default_walk_8fps.gif?inline";
import a914 from "../../assets/pokemon/gen3/dusclops/default_idle_8fps.gif?inline";
import a915 from "../../assets/pokemon/gen3/dusclops/default_walk_8fps.gif?inline";
import a916 from "../../assets/pokemon/gen3/dusclops/shiny_idle_8fps.gif?inline";
import a917 from "../../assets/pokemon/gen3/dusclops/shiny_walk_8fps.gif?inline";
import a918 from "../../assets/pokemon/gen4/dusknoir/default_idle_8fps.gif?inline";
import a919 from "../../assets/pokemon/gen4/dusknoir/default_walk_8fps.gif?inline";
import a920 from "../../assets/pokemon/gen4/dusknoir/shiny_idle_8fps.gif?inline";
import a921 from "../../assets/pokemon/gen4/dusknoir/shiny_walk_8fps.gif?inline";
import a922 from "../../assets/pokemon/gen3/duskull/default_idle_8fps.gif?inline";
import a923 from "../../assets/pokemon/gen3/duskull/default_walk_8fps.gif?inline";
import a924 from "../../assets/pokemon/gen3/duskull/shiny_idle_8fps.gif?inline";
import a925 from "../../assets/pokemon/gen3/duskull/shiny_walk_8fps.gif?inline";
import a926 from "../../assets/pokemon/gen3/dustox/default_idle_8fps.gif?inline";
import a927 from "../../assets/pokemon/gen3/dustox/default_walk_8fps.gif?inline";
import a928 from "../../assets/pokemon/gen3/dustox/shiny_idle_8fps.gif?inline";
import a929 from "../../assets/pokemon/gen3/dustox/shiny_walk_8fps.gif?inline";
import a930 from "../../assets/pokemon/gen1/eevee/default_idle_8fps.gif?inline";
import a931 from "../../assets/pokemon/gen1/eevee/default_walk_8fps.gif?inline";
import a932 from "../../assets/pokemon/gen1/eevee/shiny_idle_8fps.gif?inline";
import a933 from "../../assets/pokemon/gen1/eevee/shiny_walk_8fps.gif?inline";
import a934 from "../../assets/pokemon/gen1/ekans/default_idle_8fps.gif?inline";
import a935 from "../../assets/pokemon/gen1/ekans/default_walk_8fps.gif?inline";
import a936 from "../../assets/pokemon/gen1/ekans/shiny_idle_8fps.gif?inline";
import a937 from "../../assets/pokemon/gen1/ekans/shiny_walk_8fps.gif?inline";
import a938 from "../../assets/pokemon/gen1/electabuzz/default_idle_8fps.gif?inline";
import a939 from "../../assets/pokemon/gen1/electabuzz/default_walk_8fps.gif?inline";
import a940 from "../../assets/pokemon/gen1/electabuzz/shiny_idle_8fps.gif?inline";
import a941 from "../../assets/pokemon/gen1/electabuzz/shiny_walk_8fps.gif?inline";
import a942 from "../../assets/pokemon/gen4/electivire/default_idle_8fps.gif?inline";
import a943 from "../../assets/pokemon/gen4/electivire/default_walk_8fps.gif?inline";
import a944 from "../../assets/pokemon/gen4/electivire/shiny_idle_8fps.gif?inline";
import a945 from "../../assets/pokemon/gen4/electivire/shiny_walk_8fps.gif?inline";
import a946 from "../../assets/pokemon/gen3/electrike/default_idle_8fps.gif?inline";
import a947 from "../../assets/pokemon/gen3/electrike/default_walk_8fps.gif?inline";
import a948 from "../../assets/pokemon/gen3/electrike/shiny_idle_8fps.gif?inline";
import a949 from "../../assets/pokemon/gen3/electrike/shiny_walk_8fps.gif?inline";
import a950 from "../../assets/pokemon/gen1/electrode/default_idle_8fps.gif?inline";
import a951 from "../../assets/pokemon/gen1/electrode/default_walk_8fps.gif?inline";
import a952 from "../../assets/pokemon/gen1/electrode/shiny_idle_8fps.gif?inline";
import a953 from "../../assets/pokemon/gen1/electrode/shiny_walk_8fps.gif?inline";
import a954 from "../../assets/pokemon/gen2/elekid/default_idle_8fps.gif?inline";
import a955 from "../../assets/pokemon/gen2/elekid/default_walk_8fps.gif?inline";
import a956 from "../../assets/pokemon/gen2/elekid/shiny_idle_8fps.gif?inline";
import a957 from "../../assets/pokemon/gen2/elekid/shiny_walk_8fps.gif?inline";
import a958 from "../../assets/pokemon/gen5/elgyem/default_idle_8fps.gif?inline";
import a959 from "../../assets/pokemon/gen5/elgyem/default_walk_8fps.gif?inline";
import a960 from "../../assets/pokemon/gen5/emolga/default_idle_8fps.gif?inline";
import a961 from "../../assets/pokemon/gen5/emolga/default_walk_8fps.gif?inline";
import a962 from "../../assets/pokemon/gen4/empoleon/default_idle_8fps.gif?inline";
import a963 from "../../assets/pokemon/gen4/empoleon/default_walk_8fps.gif?inline";
import a964 from "../../assets/pokemon/gen4/empoleon/shiny_idle_8fps.gif?inline";
import a965 from "../../assets/pokemon/gen4/empoleon/shiny_walk_8fps.gif?inline";
import a966 from "../../assets/pokemon/gen2/entei/default_idle_8fps.gif?inline";
import a967 from "../../assets/pokemon/gen2/entei/default_walk_8fps.gif?inline";
import a968 from "../../assets/pokemon/gen2/entei/shiny_idle_8fps.gif?inline";
import a969 from "../../assets/pokemon/gen2/entei/shiny_walk_8fps.gif?inline";
import a970 from "../../assets/pokemon/gen2/espeon/default_idle_8fps.gif?inline";
import a971 from "../../assets/pokemon/gen2/espeon/default_walk_8fps.gif?inline";
import a972 from "../../assets/pokemon/gen2/espeon/shiny_idle_8fps.gif?inline";
import a973 from "../../assets/pokemon/gen2/espeon/shiny_walk_8fps.gif?inline";
import a974 from "../../assets/pokemon/gen1/exeggcute/default_idle_8fps.gif?inline";
import a975 from "../../assets/pokemon/gen1/exeggcute/default_walk_8fps.gif?inline";
import a976 from "../../assets/pokemon/gen1/exeggcute/shiny_idle_8fps.gif?inline";
import a977 from "../../assets/pokemon/gen1/exeggcute/shiny_walk_8fps.gif?inline";
import a978 from "../../assets/pokemon/gen1/exeggutor/default_idle_8fps.gif?inline";
import a979 from "../../assets/pokemon/gen1/exeggutor/default_walk_8fps.gif?inline";
import a980 from "../../assets/pokemon/gen1/exeggutor/shiny_idle_8fps.gif?inline";
import a981 from "../../assets/pokemon/gen1/exeggutor/shiny_walk_8fps.gif?inline";
import a982 from "../../assets/pokemon/gen3/exploud/default_idle_8fps.gif?inline";
import a983 from "../../assets/pokemon/gen3/exploud/default_walk_8fps.gif?inline";
import a984 from "../../assets/pokemon/gen3/exploud/shiny_idle_8fps.gif?inline";
import a985 from "../../assets/pokemon/gen3/exploud/shiny_walk_8fps.gif?inline";
import a986 from "../../assets/pokemon/gen1/farfetchd/default_idle_8fps.gif?inline";
import a987 from "../../assets/pokemon/gen1/farfetchd/default_walk_8fps.gif?inline";
import a988 from "../../assets/pokemon/gen1/farfetchd/shiny_idle_8fps.gif?inline";
import a989 from "../../assets/pokemon/gen1/farfetchd/shiny_walk_8fps.gif?inline";
import a990 from "../../assets/pokemon/gen1/fearow/default_idle_8fps.gif?inline";
import a991 from "../../assets/pokemon/gen1/fearow/default_walk_8fps.gif?inline";
import a992 from "../../assets/pokemon/gen1/fearow/shiny_idle_8fps.gif?inline";
import a993 from "../../assets/pokemon/gen1/fearow/shiny_walk_8fps.gif?inline";
import a994 from "../../assets/pokemon/gen3/feebas/default_idle_8fps.gif?inline";
import a995 from "../../assets/pokemon/gen3/feebas/default_walk_8fps.gif?inline";
import a996 from "../../assets/pokemon/gen3/feebas/shiny_idle_8fps.gif?inline";
import a997 from "../../assets/pokemon/gen3/feebas/shiny_walk_8fps.gif?inline";
import a998 from "../../assets/pokemon/gen2/feraligatr/default_idle_8fps.gif?inline";
import a999 from "../../assets/pokemon/gen2/feraligatr/default_walk_8fps.gif?inline";
import a1000 from "../../assets/pokemon/gen2/feraligatr/shiny_idle_8fps.gif?inline";
import a1001 from "../../assets/pokemon/gen2/feraligatr/shiny_walk_8fps.gif?inline";
import a1002 from "../../assets/pokemon/gen4/finneon/default_idle_8fps.gif?inline";
import a1003 from "../../assets/pokemon/gen4/finneon/default_walk_8fps.gif?inline";
import a1004 from "../../assets/pokemon/gen4/finneon/shiny_idle_8fps.gif?inline";
import a1005 from "../../assets/pokemon/gen4/finneon/shiny_walk_8fps.gif?inline";
import a1006 from "../../assets/pokemon/gen2/flaaffy/default_idle_8fps.gif?inline";
import a1007 from "../../assets/pokemon/gen2/flaaffy/default_walk_8fps.gif?inline";
import a1008 from "../../assets/pokemon/gen2/flaaffy/shiny_idle_8fps.gif?inline";
import a1009 from "../../assets/pokemon/gen2/flaaffy/shiny_walk_8fps.gif?inline";
import a1010 from "../../assets/pokemon/gen1/flareon/default_idle_8fps.gif?inline";
import a1011 from "../../assets/pokemon/gen1/flareon/default_walk_8fps.gif?inline";
import a1012 from "../../assets/pokemon/gen1/flareon/shiny_idle_8fps.gif?inline";
import a1013 from "../../assets/pokemon/gen1/flareon/shiny_walk_8fps.gif?inline";
import a1014 from "../../assets/pokemon/gen4/floatzel/default_idle_8fps.gif?inline";
import a1015 from "../../assets/pokemon/gen4/floatzel/default_walk_8fps.gif?inline";
import a1016 from "../../assets/pokemon/gen4/floatzel/shiny_idle_8fps.gif?inline";
import a1017 from "../../assets/pokemon/gen4/floatzel/shiny_walk_8fps.gif?inline";
import a1018 from "../../assets/pokemon/gen3/flygon/default_idle_8fps.gif?inline";
import a1019 from "../../assets/pokemon/gen3/flygon/default_walk_8fps.gif?inline";
import a1020 from "../../assets/pokemon/gen3/flygon/shiny_idle_8fps.gif?inline";
import a1021 from "../../assets/pokemon/gen3/flygon/shiny_walk_8fps.gif?inline";
import a1022 from "../../assets/pokemon/gen2/forretress/default_idle_8fps.gif?inline";
import a1023 from "../../assets/pokemon/gen2/forretress/default_walk_8fps.gif?inline";
import a1024 from "../../assets/pokemon/gen2/forretress/shiny_idle_8fps.gif?inline";
import a1025 from "../../assets/pokemon/gen2/forretress/shiny_walk_8fps.gif?inline";
import a1026 from "../../assets/pokemon/gen4/froslass/default_idle_8fps.gif?inline";
import a1027 from "../../assets/pokemon/gen4/froslass/default_walk_8fps.gif?inline";
import a1028 from "../../assets/pokemon/gen4/froslass/shiny_idle_8fps.gif?inline";
import a1029 from "../../assets/pokemon/gen4/froslass/shiny_walk_8fps.gif?inline";
import a1030 from "../../assets/pokemon/gen2/furret/default_idle_8fps.gif?inline";
import a1031 from "../../assets/pokemon/gen2/furret/default_walk_8fps.gif?inline";
import a1032 from "../../assets/pokemon/gen2/furret/shiny_idle_8fps.gif?inline";
import a1033 from "../../assets/pokemon/gen2/furret/shiny_walk_8fps.gif?inline";
import a1034 from "../../assets/pokemon/gen4/gabite/default_idle_8fps.gif?inline";
import a1035 from "../../assets/pokemon/gen4/gabite/default_walk_8fps.gif?inline";
import a1036 from "../../assets/pokemon/gen4/gabite/shiny_idle_8fps.gif?inline";
import a1037 from "../../assets/pokemon/gen4/gabite/shiny_walk_8fps.gif?inline";
import a1038 from "../../assets/pokemon/gen4/gabite_female/default_idle_8fps.gif?inline";
import a1039 from "../../assets/pokemon/gen4/gabite_female/default_walk_8fps.gif?inline";
import a1040 from "../../assets/pokemon/gen4/gabite_female/shiny_idle_8fps.gif?inline";
import a1041 from "../../assets/pokemon/gen4/gabite_female/shiny_walk_8fps.gif?inline";
import a1042 from "../../assets/pokemon/gen4/gallade/default_idle_8fps.gif?inline";
import a1043 from "../../assets/pokemon/gen4/gallade/default_walk_8fps.gif?inline";
import a1044 from "../../assets/pokemon/gen4/gallade/shiny_idle_8fps.gif?inline";
import a1045 from "../../assets/pokemon/gen4/gallade/shiny_walk_8fps.gif?inline";
import a1046 from "../../assets/pokemon/gen5/galvantula/default_idle_8fps.gif?inline";
import a1047 from "../../assets/pokemon/gen5/galvantula/default_walk_8fps.gif?inline";
import a1048 from "../../assets/pokemon/gen5/garbodor/default_idle_8fps.gif?inline";
import a1049 from "../../assets/pokemon/gen5/garbodor/default_walk_8fps.gif?inline";
import a1050 from "../../assets/pokemon/gen5/garbodor/default_walk_left_8fps.gif?inline";
import a1051 from "../../assets/pokemon/gen4/garchomp/default_idle_8fps.gif?inline";
import a1052 from "../../assets/pokemon/gen4/garchomp/default_walk_8fps.gif?inline";
import a1053 from "../../assets/pokemon/gen4/garchomp/default_walk_left_8fps.gif?inline";
import a1054 from "../../assets/pokemon/gen4/garchomp/shiny_idle_8fps.gif?inline";
import a1055 from "../../assets/pokemon/gen4/garchomp/shiny_walk_8fps.gif?inline";
import a1056 from "../../assets/pokemon/gen4/garchomp/shiny_walk_left_8fps.gif?inline";
import a1057 from "../../assets/pokemon/gen4/garchomp_female/default_idle_8fps.gif?inline";
import a1058 from "../../assets/pokemon/gen4/garchomp_female/default_walk_8fps.gif?inline";
import a1059 from "../../assets/pokemon/gen4/garchomp_female/default_walk_left_8fps.gif?inline";
import a1060 from "../../assets/pokemon/gen4/garchomp_female/shiny_idle_8fps.gif?inline";
import a1061 from "../../assets/pokemon/gen4/garchomp_female/shiny_walk_8fps.gif?inline";
import a1062 from "../../assets/pokemon/gen4/garchomp_female/shiny_walk_left_8fps.gif?inline";
import a1063 from "../../assets/pokemon/gen3/gardevoir/default_idle_8fps.gif?inline";
import a1064 from "../../assets/pokemon/gen3/gardevoir/default_walk_8fps.gif?inline";
import a1065 from "../../assets/pokemon/gen3/gardevoir/shiny_idle_8fps.gif?inline";
import a1066 from "../../assets/pokemon/gen3/gardevoir/shiny_walk_8fps.gif?inline";
import a1067 from "../../assets/pokemon/gen1/gastly/default_idle_8fps.gif?inline";
import a1068 from "../../assets/pokemon/gen1/gastly/default_walk_8fps.gif?inline";
import a1069 from "../../assets/pokemon/gen1/gastly/shiny_idle_8fps.gif?inline";
import a1070 from "../../assets/pokemon/gen1/gastly/shiny_walk_8fps.gif?inline";
import a1071 from "../../assets/pokemon/gen4/gastrodon_east/default_idle_8fps.gif?inline";
import a1072 from "../../assets/pokemon/gen4/gastrodon_east/default_walk_8fps.gif?inline";
import a1073 from "../../assets/pokemon/gen4/gastrodon_east/shiny_idle_8fps.gif?inline";
import a1074 from "../../assets/pokemon/gen4/gastrodon_east/shiny_walk_8fps.gif?inline";
import a1075 from "../../assets/pokemon/gen4/gastrodon_west/default_idle_8fps.gif?inline";
import a1076 from "../../assets/pokemon/gen4/gastrodon_west/default_walk_8fps.gif?inline";
import a1077 from "../../assets/pokemon/gen4/gastrodon_west/shiny_idle_8fps.gif?inline";
import a1078 from "../../assets/pokemon/gen4/gastrodon_west/shiny_walk_8fps.gif?inline";
import a1079 from "../../assets/pokemon/gen1/gengar/default_idle_8fps.gif?inline";
import a1080 from "../../assets/pokemon/gen1/gengar/default_walk_8fps.gif?inline";
import a1081 from "../../assets/pokemon/gen1/gengar/shiny_idle_8fps.gif?inline";
import a1082 from "../../assets/pokemon/gen1/gengar/shiny_walk_8fps.gif?inline";
import a1083 from "../../assets/pokemon/gen1/geodude/default_idle_8fps.gif?inline";
import a1084 from "../../assets/pokemon/gen1/geodude/default_walk_8fps.gif?inline";
import a1085 from "../../assets/pokemon/gen1/geodude/shiny_idle_8fps.gif?inline";
import a1086 from "../../assets/pokemon/gen1/geodude/shiny_walk_8fps.gif?inline";
import a1087 from "../../assets/pokemon/gen4/gible/default_idle_8fps.gif?inline";
import a1088 from "../../assets/pokemon/gen4/gible/default_walk_8fps.gif?inline";
import a1089 from "../../assets/pokemon/gen4/gible/default_walk_left_8fps.gif?inline";
import a1090 from "../../assets/pokemon/gen4/gible/shiny_idle_8fps.gif?inline";
import a1091 from "../../assets/pokemon/gen4/gible/shiny_walk_8fps.gif?inline";
import a1092 from "../../assets/pokemon/gen4/gible/shiny_walk_left_8fps.gif?inline";
import a1093 from "../../assets/pokemon/gen4/gible_female/default_idle_8fps.gif?inline";
import a1094 from "../../assets/pokemon/gen4/gible_female/default_walk_8fps.gif?inline";
import a1095 from "../../assets/pokemon/gen4/gible_female/default_walk_left_8fps.gif?inline";
import a1096 from "../../assets/pokemon/gen4/gible_female/shiny_idle_8fps.gif?inline";
import a1097 from "../../assets/pokemon/gen4/gible_female/shiny_walk_8fps.gif?inline";
import a1098 from "../../assets/pokemon/gen4/gible_female/shiny_walk_left_8fps.gif?inline";
import a1099 from "../../assets/pokemon/gen2/girafarig/default_idle_8fps.gif?inline";
import a1100 from "../../assets/pokemon/gen2/girafarig/default_walk_8fps.gif?inline";
import a1101 from "../../assets/pokemon/gen2/girafarig/shiny_idle_8fps.gif?inline";
import a1102 from "../../assets/pokemon/gen2/girafarig/shiny_walk_8fps.gif?inline";
import a1103 from "../../assets/pokemon/gen4/giratina/default_idle_8fps.gif?inline";
import a1104 from "../../assets/pokemon/gen4/giratina/default_walk_8fps.gif?inline";
import a1105 from "../../assets/pokemon/gen4/giratina/shiny_idle_8fps.gif?inline";
import a1106 from "../../assets/pokemon/gen4/giratina/shiny_walk_8fps.gif?inline";
import a1107 from "../../assets/pokemon/gen4/giratina_origin/default_idle_8fps.gif?inline";
import a1108 from "../../assets/pokemon/gen4/giratina_origin/default_walk_8fps.gif?inline";
import a1109 from "../../assets/pokemon/gen4/giratina_origin/shiny_idle_8fps.gif?inline";
import a1110 from "../../assets/pokemon/gen4/giratina_origin/shiny_walk_8fps.gif?inline";
import a1111 from "../../assets/pokemon/gen4/glaceon/default_idle_8fps.gif?inline";
import a1112 from "../../assets/pokemon/gen4/glaceon/default_walk_8fps.gif?inline";
import a1113 from "../../assets/pokemon/gen4/glaceon/shiny_idle_8fps.gif?inline";
import a1114 from "../../assets/pokemon/gen4/glaceon/shiny_walk_8fps.gif?inline";
import a1115 from "../../assets/pokemon/gen3/glalie/default_idle_8fps.gif?inline";
import a1116 from "../../assets/pokemon/gen3/glalie/default_walk_8fps.gif?inline";
import a1117 from "../../assets/pokemon/gen3/glalie/shiny_idle_8fps.gif?inline";
import a1118 from "../../assets/pokemon/gen3/glalie/shiny_walk_8fps.gif?inline";
import a1119 from "../../assets/pokemon/gen4/glameow/default_idle_8fps.gif?inline";
import a1120 from "../../assets/pokemon/gen4/glameow/default_walk_8fps.gif?inline";
import a1121 from "../../assets/pokemon/gen4/glameow/shiny_idle_8fps.gif?inline";
import a1122 from "../../assets/pokemon/gen4/glameow/shiny_walk_8fps.gif?inline";
import a1123 from "../../assets/pokemon/gen2/gligar/default_idle_8fps.gif?inline";
import a1124 from "../../assets/pokemon/gen2/gligar/default_walk_8fps.gif?inline";
import a1125 from "../../assets/pokemon/gen2/gligar/shiny_idle_8fps.gif?inline";
import a1126 from "../../assets/pokemon/gen2/gligar/shiny_walk_8fps.gif?inline";
import a1127 from "../../assets/pokemon/gen4/gliscor/default_idle_8fps.gif?inline";
import a1128 from "../../assets/pokemon/gen4/gliscor/default_walk_8fps.gif?inline";
import a1129 from "../../assets/pokemon/gen4/gliscor/shiny_idle_8fps.gif?inline";
import a1130 from "../../assets/pokemon/gen4/gliscor/shiny_walk_8fps.gif?inline";
import a1131 from "../../assets/pokemon/gen1/gloom/default_idle_8fps.gif?inline";
import a1132 from "../../assets/pokemon/gen1/gloom/default_walk_8fps.gif?inline";
import a1133 from "../../assets/pokemon/gen1/gloom/shiny_idle_8fps.gif?inline";
import a1134 from "../../assets/pokemon/gen1/gloom/shiny_walk_8fps.gif?inline";
import a1135 from "../../assets/pokemon/gen1/golbat/default_idle_8fps.gif?inline";
import a1136 from "../../assets/pokemon/gen1/golbat/default_walk_8fps.gif?inline";
import a1137 from "../../assets/pokemon/gen1/golbat/shiny_idle_8fps.gif?inline";
import a1138 from "../../assets/pokemon/gen1/golbat/shiny_walk_8fps.gif?inline";
import a1139 from "../../assets/pokemon/gen1/goldeen/default_idle_8fps.gif?inline";
import a1140 from "../../assets/pokemon/gen1/goldeen/default_walk_8fps.gif?inline";
import a1141 from "../../assets/pokemon/gen1/goldeen/shiny_idle_8fps.gif?inline";
import a1142 from "../../assets/pokemon/gen1/goldeen/shiny_walk_8fps.gif?inline";
import a1143 from "../../assets/pokemon/gen1/golduck/default_idle_8fps.gif?inline";
import a1144 from "../../assets/pokemon/gen1/golduck/default_walk_8fps.gif?inline";
import a1145 from "../../assets/pokemon/gen1/golduck/shiny_idle_8fps.gif?inline";
import a1146 from "../../assets/pokemon/gen1/golduck/shiny_walk_8fps.gif?inline";
import a1147 from "../../assets/pokemon/gen1/golem/default_idle_8fps.gif?inline";
import a1148 from "../../assets/pokemon/gen1/golem/default_walk_8fps.gif?inline";
import a1149 from "../../assets/pokemon/gen1/golem/shiny_idle_8fps.gif?inline";
import a1150 from "../../assets/pokemon/gen1/golem/shiny_walk_8fps.gif?inline";
import a1151 from "../../assets/pokemon/gen5/golett/default_idle_8fps.gif?inline";
import a1152 from "../../assets/pokemon/gen5/golett/default_walk_8fps.gif?inline";
import a1153 from "../../assets/pokemon/gen3/gorebyss/default_idle_8fps.gif?inline";
import a1154 from "../../assets/pokemon/gen3/gorebyss/default_walk_8fps.gif?inline";
import a1155 from "../../assets/pokemon/gen3/gorebyss/shiny_idle_8fps.gif?inline";
import a1156 from "../../assets/pokemon/gen3/gorebyss/shiny_walk_8fps.gif?inline";
import a1157 from "../../assets/pokemon/gen5/gorthorita/default_idle_8fps.gif?inline";
import a1158 from "../../assets/pokemon/gen5/gorthorita/default_walk_8fps.gif?inline";
import a1159 from "../../assets/pokemon/gen2/granbull/default_idle_8fps.gif?inline";
import a1160 from "../../assets/pokemon/gen2/granbull/default_walk_8fps.gif?inline";
import a1161 from "../../assets/pokemon/gen2/granbull/shiny_idle_8fps.gif?inline";
import a1162 from "../../assets/pokemon/gen2/granbull/shiny_walk_8fps.gif?inline";
import a1163 from "../../assets/pokemon/gen1/graveler/default_idle_8fps.gif?inline";
import a1164 from "../../assets/pokemon/gen1/graveler/default_walk_8fps.gif?inline";
import a1165 from "../../assets/pokemon/gen1/graveler/shiny_idle_8fps.gif?inline";
import a1166 from "../../assets/pokemon/gen1/graveler/shiny_walk_8fps.gif?inline";
import a1167 from "../../assets/pokemon/gen1/grimer/default_idle_8fps.gif?inline";
import a1168 from "../../assets/pokemon/gen1/grimer/default_walk_8fps.gif?inline";
import a1169 from "../../assets/pokemon/gen1/grimer/shiny_idle_8fps.gif?inline";
import a1170 from "../../assets/pokemon/gen1/grimer/shiny_walk_8fps.gif?inline";
import a1171 from "../../assets/pokemon/gen4/grotle/default_idle_8fps.gif?inline";
import a1172 from "../../assets/pokemon/gen4/grotle/default_walk_8fps.gif?inline";
import a1173 from "../../assets/pokemon/gen4/grotle/shiny_idle_8fps.gif?inline";
import a1174 from "../../assets/pokemon/gen4/grotle/shiny_walk_8fps.gif?inline";
import a1175 from "../../assets/pokemon/gen3/groudon/default_idle_8fps.gif?inline";
import a1176 from "../../assets/pokemon/gen3/groudon/default_walk_8fps.gif?inline";
import a1177 from "../../assets/pokemon/gen3/groudon/shiny_idle_8fps.gif?inline";
import a1178 from "../../assets/pokemon/gen3/groudon/shiny_walk_8fps.gif?inline";
import a1179 from "../../assets/pokemon/gen3/grovyle/default_idle_8fps.gif?inline";
import a1180 from "../../assets/pokemon/gen3/grovyle/default_walk_8fps.gif?inline";
import a1181 from "../../assets/pokemon/gen3/grovyle/shiny_idle_8fps.gif?inline";
import a1182 from "../../assets/pokemon/gen3/grovyle/shiny_walk_8fps.gif?inline";
import a1183 from "../../assets/pokemon/gen1/growlithe/default_idle_8fps.gif?inline";
import a1184 from "../../assets/pokemon/gen1/growlithe/default_walk_8fps.gif?inline";
import a1185 from "../../assets/pokemon/gen1/growlithe/shiny_idle_8fps.gif?inline";
import a1186 from "../../assets/pokemon/gen1/growlithe/shiny_walk_8fps.gif?inline";
import a1187 from "../../assets/pokemon/gen3/grumpig/default_idle_8fps.gif?inline";
import a1188 from "../../assets/pokemon/gen3/grumpig/default_walk_8fps.gif?inline";
import a1189 from "../../assets/pokemon/gen3/grumpig/shiny_idle_8fps.gif?inline";
import a1190 from "../../assets/pokemon/gen3/grumpig/shiny_walk_8fps.gif?inline";
import a1191 from "../../assets/pokemon/gen3/gulpin/default_idle_8fps.gif?inline";
import a1192 from "../../assets/pokemon/gen3/gulpin/default_walk_8fps.gif?inline";
import a1193 from "../../assets/pokemon/gen3/gulpin/shiny_idle_8fps.gif?inline";
import a1194 from "../../assets/pokemon/gen3/gulpin/shiny_walk_8fps.gif?inline";
import a1195 from "../../assets/pokemon/gen5/gurdurr/default_idle_8fps.gif?inline";
import a1196 from "../../assets/pokemon/gen5/gurdurr/default_walk_8fps.gif?inline";
import a1197 from "../../assets/pokemon/gen1/gyarados/default_idle_8fps.gif?inline";
import a1198 from "../../assets/pokemon/gen1/gyarados/default_walk_8fps.gif?inline";
import a1199 from "../../assets/pokemon/gen1/gyarados/shiny_idle_8fps.gif?inline";
import a1200 from "../../assets/pokemon/gen1/gyarados/shiny_walk_8fps.gif?inline";
import a1201 from "../../assets/pokemon/gen4/happiny/default_idle_8fps.gif?inline";
import a1202 from "../../assets/pokemon/gen4/happiny/default_walk_8fps.gif?inline";
import a1203 from "../../assets/pokemon/gen4/happiny/default_walk_left_8fps.gif?inline";
import a1204 from "../../assets/pokemon/gen4/happiny/shiny_idle_8fps.gif?inline";
import a1205 from "../../assets/pokemon/gen4/happiny/shiny_walk_8fps.gif?inline";
import a1206 from "../../assets/pokemon/gen4/happiny/shiny_walk_left_8fps.gif?inline";
import a1207 from "../../assets/pokemon/gen3/hariyama/default_idle_8fps.gif?inline";
import a1208 from "../../assets/pokemon/gen3/hariyama/default_walk_8fps.gif?inline";
import a1209 from "../../assets/pokemon/gen3/hariyama/shiny_idle_8fps.gif?inline";
import a1210 from "../../assets/pokemon/gen3/hariyama/shiny_walk_8fps.gif?inline";
import a1211 from "../../assets/pokemon/gen1/haunter/default_idle_8fps.gif?inline";
import a1212 from "../../assets/pokemon/gen1/haunter/default_walk_8fps.gif?inline";
import a1213 from "../../assets/pokemon/gen1/haunter/shiny_idle_8fps.gif?inline";
import a1214 from "../../assets/pokemon/gen1/haunter/shiny_walk_8fps.gif?inline";
import a1215 from "../../assets/pokemon/gen5/heatmor/default_idle_8fps.gif?inline";
import a1216 from "../../assets/pokemon/gen5/heatmor/default_walk_8fps.gif?inline";
import a1217 from "../../assets/pokemon/gen5/heatmor/default_walk_left_8fps.gif?inline";
import a1218 from "../../assets/pokemon/gen4/heatran/default_idle_8fps.gif?inline";
import a1219 from "../../assets/pokemon/gen4/heatran/default_walk_8fps.gif?inline";
import a1220 from "../../assets/pokemon/gen4/heatran/shiny_idle_8fps.gif?inline";
import a1221 from "../../assets/pokemon/gen4/heatran/shiny_walk_8fps.gif?inline";
import a1222 from "../../assets/pokemon/gen2/heracross_female/default_idle_8fps.gif?inline";
import a1223 from "../../assets/pokemon/gen2/heracross_female/default_walk_8fps.gif?inline";
import a1224 from "../../assets/pokemon/gen2/heracross_female/shiny_idle_8fps.gif?inline";
import a1225 from "../../assets/pokemon/gen2/heracross_female/shiny_walk_8fps.gif?inline";
import a1226 from "../../assets/pokemon/gen2/heracross_male/default_idle_8fps.gif?inline";
import a1227 from "../../assets/pokemon/gen2/heracross_male/default_walk_8fps.gif?inline";
import a1228 from "../../assets/pokemon/gen2/heracross_male/shiny_idle_8fps.gif?inline";
import a1229 from "../../assets/pokemon/gen2/heracross_male/shiny_walk_8fps.gif?inline";
import a1230 from "../../assets/pokemon/gen5/herdier/default_idle_8fps.gif?inline";
import a1231 from "../../assets/pokemon/gen5/herdier/default_walk_8fps.gif?inline";
import a1232 from "../../assets/pokemon/gen4/hippopotas_female/default_idle_8fps.gif?inline";
import a1233 from "../../assets/pokemon/gen4/hippopotas_female/default_walk_8fps.gif?inline";
import a1234 from "../../assets/pokemon/gen4/hippopotas_female/shiny_idle_8fps.gif?inline";
import a1235 from "../../assets/pokemon/gen4/hippopotas_female/shiny_walk_8fps.gif?inline";
import a1236 from "../../assets/pokemon/gen4/hippopotas_male/default_idle_8fps.gif?inline";
import a1237 from "../../assets/pokemon/gen4/hippopotas_male/default_walk_8fps.gif?inline";
import a1238 from "../../assets/pokemon/gen4/hippopotas_male/shiny_idle_8fps.gif?inline";
import a1239 from "../../assets/pokemon/gen4/hippopotas_male/shiny_walk_8fps.gif?inline";
import a1240 from "../../assets/pokemon/gen4/hippowdon_female/default_idle_8fps.gif?inline";
import a1241 from "../../assets/pokemon/gen4/hippowdon_female/default_walk_8fps.gif?inline";
import a1242 from "../../assets/pokemon/gen4/hippowdon_female/shiny_idle_8fps.gif?inline";
import a1243 from "../../assets/pokemon/gen4/hippowdon_female/shiny_walk_8fps.gif?inline";
import a1244 from "../../assets/pokemon/gen4/hippowdon_male/default_idle_8fps.gif?inline";
import a1245 from "../../assets/pokemon/gen4/hippowdon_male/default_walk_8fps.gif?inline";
import a1246 from "../../assets/pokemon/gen4/hippowdon_male/shiny_idle_8fps.gif?inline";
import a1247 from "../../assets/pokemon/gen4/hippowdon_male/shiny_walk_8fps.gif?inline";
import a1248 from "../../assets/pokemon/gen1/hitmonchan/default_idle_8fps.gif?inline";
import a1249 from "../../assets/pokemon/gen1/hitmonchan/default_walk_8fps.gif?inline";
import a1250 from "../../assets/pokemon/gen1/hitmonchan/shiny_idle_8fps.gif?inline";
import a1251 from "../../assets/pokemon/gen1/hitmonchan/shiny_walk_8fps.gif?inline";
import a1252 from "../../assets/pokemon/gen1/hitmonlee/default_idle_8fps.gif?inline";
import a1253 from "../../assets/pokemon/gen1/hitmonlee/default_walk_8fps.gif?inline";
import a1254 from "../../assets/pokemon/gen1/hitmonlee/shiny_idle_8fps.gif?inline";
import a1255 from "../../assets/pokemon/gen1/hitmonlee/shiny_walk_8fps.gif?inline";
import a1256 from "../../assets/pokemon/gen2/hitmontop/default_idle_8fps.gif?inline";
import a1257 from "../../assets/pokemon/gen2/hitmontop/default_walk_8fps.gif?inline";
import a1258 from "../../assets/pokemon/gen2/hitmontop/shiny_idle_8fps.gif?inline";
import a1259 from "../../assets/pokemon/gen2/hitmontop/shiny_walk_8fps.gif?inline";
import a1260 from "../../assets/pokemon/gen4/honchkrow/default_idle_8fps.gif?inline";
import a1261 from "../../assets/pokemon/gen4/honchkrow/default_walk_8fps.gif?inline";
import a1262 from "../../assets/pokemon/gen4/honchkrow/shiny_idle_8fps.gif?inline";
import a1263 from "../../assets/pokemon/gen4/honchkrow/shiny_walk_8fps.gif?inline";
import a1264 from "../../assets/pokemon/gen2/hooh/default_idle_8fps.gif?inline";
import a1265 from "../../assets/pokemon/gen2/hooh/default_walk_8fps.gif?inline";
import a1266 from "../../assets/pokemon/gen2/hooh/shiny_idle_8fps.gif?inline";
import a1267 from "../../assets/pokemon/gen2/hooh/shiny_walk_8fps.gif?inline";
import a1268 from "../../assets/pokemon/gen2/hoothoot/default_idle_8fps.gif?inline";
import a1269 from "../../assets/pokemon/gen2/hoothoot/default_walk_8fps.gif?inline";
import a1270 from "../../assets/pokemon/gen2/hoothoot/shiny_idle_8fps.gif?inline";
import a1271 from "../../assets/pokemon/gen2/hoothoot/shiny_walk_8fps.gif?inline";
import a1272 from "../../assets/pokemon/gen2/hoppip/default_idle_8fps.gif?inline";
import a1273 from "../../assets/pokemon/gen2/hoppip/default_walk_8fps.gif?inline";
import a1274 from "../../assets/pokemon/gen2/hoppip/shiny_idle_8fps.gif?inline";
import a1275 from "../../assets/pokemon/gen2/hoppip/shiny_walk_8fps.gif?inline";
import a1276 from "../../assets/pokemon/gen1/horsea/default_idle_8fps.gif?inline";
import a1277 from "../../assets/pokemon/gen1/horsea/default_walk_8fps.gif?inline";
import a1278 from "../../assets/pokemon/gen1/horsea/shiny_idle_8fps.gif?inline";
import a1279 from "../../assets/pokemon/gen1/horsea/shiny_walk_8fps.gif?inline";
import a1280 from "../../assets/pokemon/gen2/houndoom/default_idle_8fps.gif?inline";
import a1281 from "../../assets/pokemon/gen2/houndoom/default_walk_8fps.gif?inline";
import a1282 from "../../assets/pokemon/gen2/houndoom/shiny_idle_8fps.gif?inline";
import a1283 from "../../assets/pokemon/gen2/houndoom/shiny_walk_8fps.gif?inline";
import a1284 from "../../assets/pokemon/gen2/houndour/default_idle_8fps.gif?inline";
import a1285 from "../../assets/pokemon/gen2/houndour/default_walk_8fps.gif?inline";
import a1286 from "../../assets/pokemon/gen2/houndour/shiny_idle_8fps.gif?inline";
import a1287 from "../../assets/pokemon/gen2/houndour/shiny_walk_8fps.gif?inline";
import a1288 from "../../assets/pokemon/gen3/huntail/default_idle_8fps.gif?inline";
import a1289 from "../../assets/pokemon/gen3/huntail/default_walk_8fps.gif?inline";
import a1290 from "../../assets/pokemon/gen3/huntail/shiny_idle_8fps.gif?inline";
import a1291 from "../../assets/pokemon/gen3/huntail/shiny_walk_8fps.gif?inline";
import a1292 from "../../assets/pokemon/gen1/hypno/default_idle_8fps.gif?inline";
import a1293 from "../../assets/pokemon/gen1/hypno/default_walk_8fps.gif?inline";
import a1294 from "../../assets/pokemon/gen1/hypno/shiny_idle_8fps.gif?inline";
import a1295 from "../../assets/pokemon/gen1/hypno/shiny_walk_8fps.gif?inline";
import a1296 from "../../assets/pokemon/gen2/igglybuff/default_idle_8fps.gif?inline";
import a1297 from "../../assets/pokemon/gen2/igglybuff/default_walk_8fps.gif?inline";
import a1298 from "../../assets/pokemon/gen2/igglybuff/shiny_idle_8fps.gif?inline";
import a1299 from "../../assets/pokemon/gen2/igglybuff/shiny_walk_8fps.gif?inline";
import a1300 from "../../assets/pokemon/gen3/illumise/default_idle_8fps.gif?inline";
import a1301 from "../../assets/pokemon/gen3/illumise/default_walk_8fps.gif?inline";
import a1302 from "../../assets/pokemon/gen3/illumise/shiny_idle_8fps.gif?inline";
import a1303 from "../../assets/pokemon/gen3/illumise/shiny_walk_8fps.gif?inline";
import a1304 from "../../assets/pokemon/gen4/infernape/default_idle_8fps.gif?inline";
import a1305 from "../../assets/pokemon/gen4/infernape/default_walk_8fps.gif?inline";
import a1306 from "../../assets/pokemon/gen4/infernape/shiny_idle_8fps.gif?inline";
import a1307 from "../../assets/pokemon/gen4/infernape/shiny_walk_8fps.gif?inline";
import a1308 from "../../assets/pokemon/gen1/ivysaur/default_idle_8fps.gif?inline";
import a1309 from "../../assets/pokemon/gen1/ivysaur/default_walk_8fps.gif?inline";
import a1310 from "../../assets/pokemon/gen1/ivysaur/shiny_idle_8fps.gif?inline";
import a1311 from "../../assets/pokemon/gen1/ivysaur/shiny_walk_8fps.gif?inline";
import a1312 from "../../assets/pokemon/gen1/jigglypuff/default_idle_8fps.gif?inline";
import a1313 from "../../assets/pokemon/gen1/jigglypuff/default_walk_8fps.gif?inline";
import a1314 from "../../assets/pokemon/gen1/jigglypuff/shiny_idle_8fps.gif?inline";
import a1315 from "../../assets/pokemon/gen1/jigglypuff/shiny_walk_8fps.gif?inline";
import a1316 from "../../assets/pokemon/gen3/jirachi/default_idle_8fps.gif?inline";
import a1317 from "../../assets/pokemon/gen3/jirachi/default_walk_8fps.gif?inline";
import a1318 from "../../assets/pokemon/gen3/jirachi/shiny_idle_8fps.gif?inline";
import a1319 from "../../assets/pokemon/gen3/jirachi/shiny_walk_8fps.gif?inline";
import a1320 from "../../assets/pokemon/gen1/jolteon/default_idle_8fps.gif?inline";
import a1321 from "../../assets/pokemon/gen1/jolteon/default_walk_8fps.gif?inline";
import a1322 from "../../assets/pokemon/gen1/jolteon/shiny_idle_8fps.gif?inline";
import a1323 from "../../assets/pokemon/gen1/jolteon/shiny_walk_8fps.gif?inline";
import a1324 from "../../assets/pokemon/gen2/jumpluff/default_idle_8fps.gif?inline";
import a1325 from "../../assets/pokemon/gen2/jumpluff/default_walk_8fps.gif?inline";
import a1326 from "../../assets/pokemon/gen2/jumpluff/shiny_idle_8fps.gif?inline";
import a1327 from "../../assets/pokemon/gen2/jumpluff/shiny_walk_8fps.gif?inline";
import a1328 from "../../assets/pokemon/gen1/jynx/default_idle_8fps.gif?inline";
import a1329 from "../../assets/pokemon/gen1/jynx/default_walk_8fps.gif?inline";
import a1330 from "../../assets/pokemon/gen1/jynx/shiny_idle_8fps.gif?inline";
import a1331 from "../../assets/pokemon/gen1/jynx/shiny_walk_8fps.gif?inline";
import a1332 from "../../assets/pokemon/gen1/kabuto/default_idle_8fps.gif?inline";
import a1333 from "../../assets/pokemon/gen1/kabuto/default_walk_8fps.gif?inline";
import a1334 from "../../assets/pokemon/gen1/kabuto/shiny_idle_8fps.gif?inline";
import a1335 from "../../assets/pokemon/gen1/kabuto/shiny_walk_8fps.gif?inline";
import a1336 from "../../assets/pokemon/gen1/kabutops/default_idle_8fps.gif?inline";
import a1337 from "../../assets/pokemon/gen1/kabutops/default_walk_8fps.gif?inline";
import a1338 from "../../assets/pokemon/gen1/kabutops/shiny_idle_8fps.gif?inline";
import a1339 from "../../assets/pokemon/gen1/kabutops/shiny_walk_8fps.gif?inline";
import a1340 from "../../assets/pokemon/gen1/kadabra/default_idle_8fps.gif?inline";
import a1341 from "../../assets/pokemon/gen1/kadabra/default_walk_8fps.gif?inline";
import a1342 from "../../assets/pokemon/gen1/kadabra/shiny_idle_8fps.gif?inline";
import a1343 from "../../assets/pokemon/gen1/kadabra/shiny_walk_8fps.gif?inline";
import a1344 from "../../assets/pokemon/gen1/kakuna/default_idle_8fps.gif?inline";
import a1345 from "../../assets/pokemon/gen1/kakuna/default_walk_8fps.gif?inline";
import a1346 from "../../assets/pokemon/gen1/kakuna/shiny_idle_8fps.gif?inline";
import a1347 from "../../assets/pokemon/gen1/kakuna/shiny_walk_8fps.gif?inline";
import a1348 from "../../assets/pokemon/gen1/kangaskhan/default_idle_8fps.gif?inline";
import a1349 from "../../assets/pokemon/gen1/kangaskhan/default_walk_8fps.gif?inline";
import a1350 from "../../assets/pokemon/gen1/kangaskhan/shiny_idle_8fps.gif?inline";
import a1351 from "../../assets/pokemon/gen1/kangaskhan/shiny_walk_8fps.gif?inline";
import a1352 from "../../assets/pokemon/gen5/karrablast/default_idle_8fps.gif?inline";
import a1353 from "../../assets/pokemon/gen5/karrablast/default_walk_8fps.gif?inline";
import a1354 from "../../assets/pokemon/gen3/kecleon/default_idle_8fps.gif?inline";
import a1355 from "../../assets/pokemon/gen3/kecleon/default_walk_8fps.gif?inline";
import a1356 from "../../assets/pokemon/gen3/kecleon/shiny_idle_8fps.gif?inline";
import a1357 from "../../assets/pokemon/gen3/kecleon/shiny_walk_8fps.gif?inline";
import a1358 from "../../assets/pokemon/gen5/keldeo/default_idle_8fps.gif?inline";
import a1359 from "../../assets/pokemon/gen5/keldeo/default_walk_8fps.gif?inline";
import a1360 from "../../assets/pokemon/gen2/kingdra/default_idle_8fps.gif?inline";
import a1361 from "../../assets/pokemon/gen2/kingdra/default_walk_8fps.gif?inline";
import a1362 from "../../assets/pokemon/gen2/kingdra/shiny_idle_8fps.gif?inline";
import a1363 from "../../assets/pokemon/gen2/kingdra/shiny_walk_8fps.gif?inline";
import a1364 from "../../assets/pokemon/gen1/kingler/default_idle_8fps.gif?inline";
import a1365 from "../../assets/pokemon/gen1/kingler/default_walk_8fps.gif?inline";
import a1366 from "../../assets/pokemon/gen1/kingler/shiny_idle_8fps.gif?inline";
import a1367 from "../../assets/pokemon/gen1/kingler/shiny_walk_8fps.gif?inline";
import a1368 from "../../assets/pokemon/gen3/kirlia/default_idle_8fps.gif?inline";
import a1369 from "../../assets/pokemon/gen3/kirlia/default_walk_8fps.gif?inline";
import a1370 from "../../assets/pokemon/gen3/kirlia/shiny_idle_8fps.gif?inline";
import a1371 from "../../assets/pokemon/gen3/kirlia/shiny_walk_8fps.gif?inline";
import a1372 from "../../assets/pokemon/gen5/klang/default_idle_8fps.gif?inline";
import a1373 from "../../assets/pokemon/gen5/klang/default_walk_8fps.gif?inline";
import a1374 from "../../assets/pokemon/gen5/klang/default_walk_left_8fps.gif?inline";
import a1375 from "../../assets/pokemon/gen1/koffing/default_idle_8fps.gif?inline";
import a1376 from "../../assets/pokemon/gen1/koffing/default_walk_8fps.gif?inline";
import a1377 from "../../assets/pokemon/gen1/koffing/shiny_idle_8fps.gif?inline";
import a1378 from "../../assets/pokemon/gen1/koffing/shiny_walk_8fps.gif?inline";
import a1379 from "../../assets/pokemon/gen1/krabby/default_idle_8fps.gif?inline";
import a1380 from "../../assets/pokemon/gen1/krabby/default_walk_8fps.gif?inline";
import a1381 from "../../assets/pokemon/gen1/krabby/shiny_idle_8fps.gif?inline";
import a1382 from "../../assets/pokemon/gen1/krabby/shiny_walk_8fps.gif?inline";
import a1383 from "../../assets/pokemon/gen4/kricketot/default_idle_8fps.gif?inline";
import a1384 from "../../assets/pokemon/gen4/kricketot/default_walk_8fps.gif?inline";
import a1385 from "../../assets/pokemon/gen4/kricketot/default_walk_left_8fps.gif?inline";
import a1386 from "../../assets/pokemon/gen4/kricketot/shiny_idle_8fps.gif?inline";
import a1387 from "../../assets/pokemon/gen4/kricketot/shiny_walk_8fps.gif?inline";
import a1388 from "../../assets/pokemon/gen4/kricketot/shiny_walk_left_8fps.gif?inline";
import a1389 from "../../assets/pokemon/gen4/kricketune/default_idle_8fps.gif?inline";
import a1390 from "../../assets/pokemon/gen4/kricketune/default_walk_8fps.gif?inline";
import a1391 from "../../assets/pokemon/gen4/kricketune/default_walk_left_8fps.gif?inline";
import a1392 from "../../assets/pokemon/gen4/kricketune/shiny_idle_8fps.gif?inline";
import a1393 from "../../assets/pokemon/gen4/kricketune/shiny_walk_8fps.gif?inline";
import a1394 from "../../assets/pokemon/gen4/kricketune/shiny_walk_left_8fps.gif?inline";
import a1395 from "../../assets/pokemon/gen5/krokorok/default_idle_8fps.gif?inline";
import a1396 from "../../assets/pokemon/gen5/krokorok/default_walk_8fps.gif?inline";
import a1397 from "../../assets/pokemon/gen5/krookodile/default_idle_8fps.gif?inline";
import a1398 from "../../assets/pokemon/gen5/krookodile/default_walk_8fps.gif?inline";
import a1399 from "../../assets/pokemon/gen3/kyogre/default_idle_8fps.gif?inline";
import a1400 from "../../assets/pokemon/gen3/kyogre/default_walk_8fps.gif?inline";
import a1401 from "../../assets/pokemon/gen3/kyogre/shiny_idle_8fps.gif?inline";
import a1402 from "../../assets/pokemon/gen3/kyogre/shiny_walk_8fps.gif?inline";
import a1403 from "../../assets/pokemon/gen3/lairon/default_idle_8fps.gif?inline";
import a1404 from "../../assets/pokemon/gen3/lairon/default_walk_8fps.gif?inline";
import a1405 from "../../assets/pokemon/gen3/lairon/shiny_idle_8fps.gif?inline";
import a1406 from "../../assets/pokemon/gen3/lairon/shiny_walk_8fps.gif?inline";
import a1407 from "../../assets/pokemon/gen2/lanturn/default_idle_8fps.gif?inline";
import a1408 from "../../assets/pokemon/gen2/lanturn/default_walk_8fps.gif?inline";
import a1409 from "../../assets/pokemon/gen2/lanturn/shiny_idle_8fps.gif?inline";
import a1410 from "../../assets/pokemon/gen2/lanturn/shiny_walk_8fps.gif?inline";
import a1411 from "../../assets/pokemon/gen1/lapras/default_idle_8fps.gif?inline";
import a1412 from "../../assets/pokemon/gen1/lapras/default_walk_8fps.gif?inline";
import a1413 from "../../assets/pokemon/gen1/lapras/shiny_idle_8fps.gif?inline";
import a1414 from "../../assets/pokemon/gen1/lapras/shiny_walk_8fps.gif?inline";
import a1415 from "../../assets/pokemon/gen2/larvitar/default_idle_8fps.gif?inline";
import a1416 from "../../assets/pokemon/gen2/larvitar/default_walk_8fps.gif?inline";
import a1417 from "../../assets/pokemon/gen2/larvitar/shiny_idle_8fps.gif?inline";
import a1418 from "../../assets/pokemon/gen2/larvitar/shiny_walk_8fps.gif?inline";
import a1419 from "../../assets/pokemon/gen3/latias/default_idle_8fps.gif?inline";
import a1420 from "../../assets/pokemon/gen3/latias/default_walk_8fps.gif?inline";
import a1421 from "../../assets/pokemon/gen3/latias/shiny_idle_8fps.gif?inline";
import a1422 from "../../assets/pokemon/gen3/latias/shiny_walk_8fps.gif?inline";
import a1423 from "../../assets/pokemon/gen3/latios/default_idle_8fps.gif?inline";
import a1424 from "../../assets/pokemon/gen3/latios/default_walk_8fps.gif?inline";
import a1425 from "../../assets/pokemon/gen3/latios/shiny_idle_8fps.gif?inline";
import a1426 from "../../assets/pokemon/gen3/latios/shiny_walk_8fps.gif?inline";
import a1427 from "../../assets/pokemon/gen4/leafeon/default_idle_8fps.gif?inline";
import a1428 from "../../assets/pokemon/gen4/leafeon/default_walk_8fps.gif?inline";
import a1429 from "../../assets/pokemon/gen4/leafeon/shiny_idle_8fps.gif?inline";
import a1430 from "../../assets/pokemon/gen4/leafeon/shiny_walk_8fps.gif?inline";
import a1431 from "../../assets/pokemon/gen5/leavanny/default_idle_8fps.gif?inline";
import a1432 from "../../assets/pokemon/gen5/leavanny/default_walk_8fps.gif?inline";
import a1433 from "../../assets/pokemon/gen2/ledian/default_idle_8fps.gif?inline";
import a1434 from "../../assets/pokemon/gen2/ledian/default_walk_8fps.gif?inline";
import a1435 from "../../assets/pokemon/gen2/ledian/shiny_idle_8fps.gif?inline";
import a1436 from "../../assets/pokemon/gen2/ledian/shiny_walk_8fps.gif?inline";
import a1437 from "../../assets/pokemon/gen2/ledyba/default_idle_8fps.gif?inline";
import a1438 from "../../assets/pokemon/gen2/ledyba/default_walk_8fps.gif?inline";
import a1439 from "../../assets/pokemon/gen2/ledyba/shiny_idle_8fps.gif?inline";
import a1440 from "../../assets/pokemon/gen2/ledyba/shiny_walk_8fps.gif?inline";
import a1441 from "../../assets/pokemon/gen4/lickilicky/default_idle_8fps.gif?inline";
import a1442 from "../../assets/pokemon/gen4/lickilicky/default_walk_8fps.gif?inline";
import a1443 from "../../assets/pokemon/gen4/lickilicky/shiny_idle_8fps.gif?inline";
import a1444 from "../../assets/pokemon/gen4/lickilicky/shiny_walk_8fps.gif?inline";
import a1445 from "../../assets/pokemon/gen1/lickitung/default_idle_8fps.gif?inline";
import a1446 from "../../assets/pokemon/gen1/lickitung/default_walk_8fps.gif?inline";
import a1447 from "../../assets/pokemon/gen1/lickitung/shiny_idle_8fps.gif?inline";
import a1448 from "../../assets/pokemon/gen1/lickitung/shiny_walk_8fps.gif?inline";
import a1449 from "../../assets/pokemon/gen5/liepard/default_idle_8fps.gif?inline";
import a1450 from "../../assets/pokemon/gen5/liepard/default_walk_8fps.gif?inline";
import a1451 from "../../assets/pokemon/gen3/lileep/default_idle_8fps.gif?inline";
import a1452 from "../../assets/pokemon/gen3/lileep/default_walk_8fps.gif?inline";
import a1453 from "../../assets/pokemon/gen3/lileep/shiny_idle_8fps.gif?inline";
import a1454 from "../../assets/pokemon/gen3/lileep/shiny_walk_8fps.gif?inline";
import a1455 from "../../assets/pokemon/gen3/linoone/default_idle_8fps.gif?inline";
import a1456 from "../../assets/pokemon/gen3/linoone/default_walk_8fps.gif?inline";
import a1457 from "../../assets/pokemon/gen3/linoone/shiny_idle_8fps.gif?inline";
import a1458 from "../../assets/pokemon/gen3/linoone/shiny_walk_8fps.gif?inline";
import a1459 from "../../assets/pokemon/gen5/litwick/default_idle_8fps.gif?inline";
import a1460 from "../../assets/pokemon/gen5/litwick/default_walk_8fps.gif?inline";
import a1461 from "../../assets/pokemon/gen5/litwick/default_walk_left_8fps.gif?inline";
import a1462 from "../../assets/pokemon/gen3/lombre/default_idle_8fps.gif?inline";
import a1463 from "../../assets/pokemon/gen3/lombre/default_walk_8fps.gif?inline";
import a1464 from "../../assets/pokemon/gen3/lombre/shiny_idle_8fps.gif?inline";
import a1465 from "../../assets/pokemon/gen3/lombre/shiny_walk_8fps.gif?inline";
import a1466 from "../../assets/pokemon/gen4/lopunny/default_idle_8fps.gif?inline";
import a1467 from "../../assets/pokemon/gen4/lopunny/default_walk_8fps.gif?inline";
import a1468 from "../../assets/pokemon/gen4/lopunny/shiny_idle_8fps.gif?inline";
import a1469 from "../../assets/pokemon/gen4/lopunny/shiny_walk_8fps.gif?inline";
import a1470 from "../../assets/pokemon/gen3/lotad/default_idle_8fps.gif?inline";
import a1471 from "../../assets/pokemon/gen3/lotad/default_walk_8fps.gif?inline";
import a1472 from "../../assets/pokemon/gen3/lotad/shiny_idle_8fps.gif?inline";
import a1473 from "../../assets/pokemon/gen3/lotad/shiny_walk_8fps.gif?inline";
import a1474 from "../../assets/pokemon/gen3/loudred/default_idle_8fps.gif?inline";
import a1475 from "../../assets/pokemon/gen3/loudred/default_walk_8fps.gif?inline";
import a1476 from "../../assets/pokemon/gen3/loudred/shiny_idle_8fps.gif?inline";
import a1477 from "../../assets/pokemon/gen3/loudred/shiny_walk_8fps.gif?inline";
import a1478 from "../../assets/pokemon/gen4/lucario/default_idle_8fps.gif?inline";
import a1479 from "../../assets/pokemon/gen4/lucario/default_walk_8fps.gif?inline";
import a1480 from "../../assets/pokemon/gen4/lucario/shiny_idle_8fps.gif?inline";
import a1481 from "../../assets/pokemon/gen4/lucario/shiny_walk_8fps.gif?inline";
import a1482 from "../../assets/pokemon/gen3/ludicolo/default_idle_8fps.gif?inline";
import a1483 from "../../assets/pokemon/gen3/ludicolo/default_walk_8fps.gif?inline";
import a1484 from "../../assets/pokemon/gen3/ludicolo/shiny_idle_8fps.gif?inline";
import a1485 from "../../assets/pokemon/gen3/ludicolo/shiny_walk_8fps.gif?inline";
import a1486 from "../../assets/pokemon/gen2/lugia/default_idle_8fps.gif?inline";
import a1487 from "../../assets/pokemon/gen2/lugia/default_walk_8fps.gif?inline";
import a1488 from "../../assets/pokemon/gen2/lugia/shiny_idle_8fps.gif?inline";
import a1489 from "../../assets/pokemon/gen2/lugia/shiny_walk_8fps.gif?inline";
import a1490 from "../../assets/pokemon/gen4/lumineon/default_idle_8fps.gif?inline";
import a1491 from "../../assets/pokemon/gen4/lumineon/default_walk_8fps.gif?inline";
import a1492 from "../../assets/pokemon/gen4/lumineon/shiny_idle_8fps.gif?inline";
import a1493 from "../../assets/pokemon/gen4/lumineon/shiny_walk_8fps.gif?inline";
import a1494 from "../../assets/pokemon/gen3/lunatone/default_idle_8fps.gif?inline";
import a1495 from "../../assets/pokemon/gen3/lunatone/default_walk_8fps.gif?inline";
import a1496 from "../../assets/pokemon/gen3/lunatone/shiny_idle_8fps.gif?inline";
import a1497 from "../../assets/pokemon/gen3/lunatone/shiny_walk_8fps.gif?inline";
import a1498 from "../../assets/pokemon/gen3/luvdisc/default_idle_8fps.gif?inline";
import a1499 from "../../assets/pokemon/gen3/luvdisc/default_walk_8fps.gif?inline";
import a1500 from "../../assets/pokemon/gen3/luvdisc/shiny_idle_8fps.gif?inline";
import a1501 from "../../assets/pokemon/gen3/luvdisc/shiny_walk_8fps.gif?inline";
import a1502 from "../../assets/pokemon/gen4/luxio/default_idle_8fps.gif?inline";
import a1503 from "../../assets/pokemon/gen4/luxio/default_walk_8fps.gif?inline";
import a1504 from "../../assets/pokemon/gen4/luxio/shiny_idle_8fps.gif?inline";
import a1505 from "../../assets/pokemon/gen4/luxio/shiny_walk_8fps.gif?inline";
import a1506 from "../../assets/pokemon/gen4/luxray/default_idle_8fps.gif?inline";
import a1507 from "../../assets/pokemon/gen4/luxray/default_walk_8fps.gif?inline";
import a1508 from "../../assets/pokemon/gen4/luxray/shiny_idle_8fps.gif?inline";
import a1509 from "../../assets/pokemon/gen4/luxray/shiny_walk_8fps.gif?inline";
import a1510 from "../../assets/pokemon/gen1/machamp/default_idle_8fps.gif?inline";
import a1511 from "../../assets/pokemon/gen1/machamp/default_walk_8fps.gif?inline";
import a1512 from "../../assets/pokemon/gen1/machamp/shiny_idle_8fps.gif?inline";
import a1513 from "../../assets/pokemon/gen1/machamp/shiny_walk_8fps.gif?inline";
import a1514 from "../../assets/pokemon/gen1/machoke/default_idle_8fps.gif?inline";
import a1515 from "../../assets/pokemon/gen1/machoke/default_walk_8fps.gif?inline";
import a1516 from "../../assets/pokemon/gen1/machoke/shiny_idle_8fps.gif?inline";
import a1517 from "../../assets/pokemon/gen1/machoke/shiny_walk_8fps.gif?inline";
import a1518 from "../../assets/pokemon/gen1/machop/default_idle_8fps.gif?inline";
import a1519 from "../../assets/pokemon/gen1/machop/default_walk_8fps.gif?inline";
import a1520 from "../../assets/pokemon/gen1/machop/shiny_idle_8fps.gif?inline";
import a1521 from "../../assets/pokemon/gen1/machop/shiny_walk_8fps.gif?inline";
import a1522 from "../../assets/pokemon/gen2/magby/default_idle_8fps.gif?inline";
import a1523 from "../../assets/pokemon/gen2/magby/default_walk_8fps.gif?inline";
import a1524 from "../../assets/pokemon/gen2/magby/shiny_idle_8fps.gif?inline";
import a1525 from "../../assets/pokemon/gen2/magby/shiny_walk_8fps.gif?inline";
import a1526 from "../../assets/pokemon/gen2/magcargo/default_idle_8fps.gif?inline";
import a1527 from "../../assets/pokemon/gen2/magcargo/default_walk_8fps.gif?inline";
import a1528 from "../../assets/pokemon/gen2/magcargo/shiny_idle_8fps.gif?inline";
import a1529 from "../../assets/pokemon/gen2/magcargo/shiny_walk_8fps.gif?inline";
import a1530 from "../../assets/pokemon/gen1/magikarp/default_idle_8fps.gif?inline";
import a1531 from "../../assets/pokemon/gen1/magikarp/default_walk_8fps.gif?inline";
import a1532 from "../../assets/pokemon/gen1/magikarp/shiny_idle_8fps.gif?inline";
import a1533 from "../../assets/pokemon/gen1/magikarp/shiny_walk_8fps.gif?inline";
import a1534 from "../../assets/pokemon/gen1/magmar/default_idle_8fps.gif?inline";
import a1535 from "../../assets/pokemon/gen1/magmar/default_walk_8fps.gif?inline";
import a1536 from "../../assets/pokemon/gen1/magmar/shiny_idle_8fps.gif?inline";
import a1537 from "../../assets/pokemon/gen1/magmar/shiny_walk_8fps.gif?inline";
import a1538 from "../../assets/pokemon/gen4/magmortar/default_idle_8fps.gif?inline";
import a1539 from "../../assets/pokemon/gen4/magmortar/default_walk_8fps.gif?inline";
import a1540 from "../../assets/pokemon/gen4/magmortar/shiny_idle_8fps.gif?inline";
import a1541 from "../../assets/pokemon/gen4/magmortar/shiny_walk_8fps.gif?inline";
import a1542 from "../../assets/pokemon/gen1/magnemite/default_idle_8fps.gif?inline";
import a1543 from "../../assets/pokemon/gen1/magnemite/default_walk_8fps.gif?inline";
import a1544 from "../../assets/pokemon/gen1/magnemite/shiny_idle_8fps.gif?inline";
import a1545 from "../../assets/pokemon/gen1/magnemite/shiny_walk_8fps.gif?inline";
import a1546 from "../../assets/pokemon/gen1/magneton/default_idle_8fps.gif?inline";
import a1547 from "../../assets/pokemon/gen1/magneton/default_walk_8fps.gif?inline";
import a1548 from "../../assets/pokemon/gen1/magneton/shiny_idle_8fps.gif?inline";
import a1549 from "../../assets/pokemon/gen1/magneton/shiny_walk_8fps.gif?inline";
import a1550 from "../../assets/pokemon/gen4/magnezone/default_idle_8fps.gif?inline";
import a1551 from "../../assets/pokemon/gen4/magnezone/default_walk_8fps.gif?inline";
import a1552 from "../../assets/pokemon/gen4/magnezone/shiny_idle_8fps.gif?inline";
import a1553 from "../../assets/pokemon/gen4/magnezone/shiny_walk_8fps.gif?inline";
import a1554 from "../../assets/pokemon/gen3/makuhita/default_idle_8fps.gif?inline";
import a1555 from "../../assets/pokemon/gen3/makuhita/default_walk_8fps.gif?inline";
import a1556 from "../../assets/pokemon/gen3/makuhita/shiny_idle_8fps.gif?inline";
import a1557 from "../../assets/pokemon/gen3/makuhita/shiny_walk_8fps.gif?inline";
import a1558 from "../../assets/pokemon/gen4/mamoswine/default_idle_8fps.gif?inline";
import a1559 from "../../assets/pokemon/gen4/mamoswine/default_walk_8fps.gif?inline";
import a1560 from "../../assets/pokemon/gen4/mamoswine/shiny_idle_8fps.gif?inline";
import a1561 from "../../assets/pokemon/gen4/mamoswine/shiny_walk_8fps.gif?inline";
import a1562 from "../../assets/pokemon/gen4/manaphy/default_idle_8fps.gif?inline";
import a1563 from "../../assets/pokemon/gen4/manaphy/default_walk_8fps.gif?inline";
import a1564 from "../../assets/pokemon/gen4/manaphy/shiny_idle_8fps.gif?inline";
import a1565 from "../../assets/pokemon/gen4/manaphy/shiny_walk_8fps.gif?inline";
import a1566 from "../../assets/pokemon/gen5/mandibuzz/default_idle_8fps.gif?inline";
import a1567 from "../../assets/pokemon/gen5/mandibuzz/default_walk_8fps.gif?inline";
import a1568 from "../../assets/pokemon/gen3/manectric/default_idle_8fps.gif?inline";
import a1569 from "../../assets/pokemon/gen3/manectric/default_walk_8fps.gif?inline";
import a1570 from "../../assets/pokemon/gen3/manectric/shiny_idle_8fps.gif?inline";
import a1571 from "../../assets/pokemon/gen3/manectric/shiny_walk_8fps.gif?inline";
import a1572 from "../../assets/pokemon/gen1/mankey/default_idle_8fps.gif?inline";
import a1573 from "../../assets/pokemon/gen1/mankey/default_walk_8fps.gif?inline";
import a1574 from "../../assets/pokemon/gen1/mankey/shiny_idle_8fps.gif?inline";
import a1575 from "../../assets/pokemon/gen1/mankey/shiny_walk_8fps.gif?inline";
import a1576 from "../../assets/pokemon/gen2/mantine/default_idle_8fps.gif?inline";
import a1577 from "../../assets/pokemon/gen2/mantine/default_walk_8fps.gif?inline";
import a1578 from "../../assets/pokemon/gen2/mantine/shiny_idle_8fps.gif?inline";
import a1579 from "../../assets/pokemon/gen2/mantine/shiny_walk_8fps.gif?inline";
import a1580 from "../../assets/pokemon/gen4/mantyke/default_idle_8fps.gif?inline";
import a1581 from "../../assets/pokemon/gen4/mantyke/default_walk_8fps.gif?inline";
import a1582 from "../../assets/pokemon/gen4/mantyke/shiny_idle_8fps.gif?inline";
import a1583 from "../../assets/pokemon/gen4/mantyke/shiny_walk_8fps.gif?inline";
import a1584 from "../../assets/pokemon/gen5/maractus/default_idle_8fps.gif?inline";
import a1585 from "../../assets/pokemon/gen5/maractus/default_walk_8fps.gif?inline";
import a1586 from "../../assets/pokemon/gen2/mareep/default_idle_8fps.gif?inline";
import a1587 from "../../assets/pokemon/gen2/mareep/default_walk_8fps.gif?inline";
import a1588 from "../../assets/pokemon/gen2/mareep/shiny_idle_8fps.gif?inline";
import a1589 from "../../assets/pokemon/gen2/mareep/shiny_walk_8fps.gif?inline";
import a1590 from "../../assets/pokemon/gen2/marill/default_idle_8fps.gif?inline";
import a1591 from "../../assets/pokemon/gen2/marill/default_walk_8fps.gif?inline";
import a1592 from "../../assets/pokemon/gen2/marill/shiny_idle_8fps.gif?inline";
import a1593 from "../../assets/pokemon/gen2/marill/shiny_walk_8fps.gif?inline";
import a1594 from "../../assets/pokemon/gen1/marowak/default_idle_8fps.gif?inline";
import a1595 from "../../assets/pokemon/gen1/marowak/default_walk_8fps.gif?inline";
import a1596 from "../../assets/pokemon/gen1/marowak/shiny_idle_8fps.gif?inline";
import a1597 from "../../assets/pokemon/gen1/marowak/shiny_walk_8fps.gif?inline";
import a1598 from "../../assets/pokemon/gen3/marshtomp/default_idle_8fps.gif?inline";
import a1599 from "../../assets/pokemon/gen3/marshtomp/default_walk_8fps.gif?inline";
import a1600 from "../../assets/pokemon/gen3/marshtomp/shiny_idle_8fps.gif?inline";
import a1601 from "../../assets/pokemon/gen3/marshtomp/shiny_walk_8fps.gif?inline";
import a1602 from "../../assets/pokemon/gen3/masquerain/default_idle_8fps.gif?inline";
import a1603 from "../../assets/pokemon/gen3/masquerain/default_walk_8fps.gif?inline";
import a1604 from "../../assets/pokemon/gen3/masquerain/shiny_idle_8fps.gif?inline";
import a1605 from "../../assets/pokemon/gen3/masquerain/shiny_walk_8fps.gif?inline";
import a1606 from "../../assets/pokemon/gen3/mawile/default_idle_8fps.gif?inline";
import a1607 from "../../assets/pokemon/gen3/mawile/default_walk_8fps.gif?inline";
import a1608 from "../../assets/pokemon/gen3/mawile/shiny_idle_8fps.gif?inline";
import a1609 from "../../assets/pokemon/gen3/mawile/shiny_walk_8fps.gif?inline";
import a1610 from "../../assets/pokemon/gen3/medicham/default_idle_8fps.gif?inline";
import a1611 from "../../assets/pokemon/gen3/medicham/default_walk_8fps.gif?inline";
import a1612 from "../../assets/pokemon/gen3/medicham/shiny_idle_8fps.gif?inline";
import a1613 from "../../assets/pokemon/gen3/medicham/shiny_walk_8fps.gif?inline";
import a1614 from "../../assets/pokemon/gen3/meditite/default_idle_8fps.gif?inline";
import a1615 from "../../assets/pokemon/gen3/meditite/default_walk_8fps.gif?inline";
import a1616 from "../../assets/pokemon/gen3/meditite/shiny_idle_8fps.gif?inline";
import a1617 from "../../assets/pokemon/gen3/meditite/shiny_walk_8fps.gif?inline";
import a1618 from "../../assets/pokemon/gen2/meganium/default_idle_8fps.gif?inline";
import a1619 from "../../assets/pokemon/gen2/meganium/default_walk_8fps.gif?inline";
import a1620 from "../../assets/pokemon/gen2/meganium/shiny_idle_8fps.gif?inline";
import a1621 from "../../assets/pokemon/gen2/meganium/shiny_walk_8fps.gif?inline";
import a1622 from "../../assets/pokemon/gen2/meganium_female/default_idle_8fps.gif?inline";
import a1623 from "../../assets/pokemon/gen2/meganium_female/default_walk_8fps.gif?inline";
import a1624 from "../../assets/pokemon/gen2/meganium_female/shiny_idle_8fps.gif?inline";
import a1625 from "../../assets/pokemon/gen2/meganium_female/shiny_walk_8fps.gif?inline";
import a1626 from "../../assets/pokemon/gen5/meloetta/default_idle_8fps.gif?inline";
import a1627 from "../../assets/pokemon/gen5/meloetta/default_walk_8fps.gif?inline";
import a1628 from "../../assets/pokemon/gen5/meloetta/default_walk_left_8fps.gif?inline";
import a1629 from "../../assets/pokemon/gen1/meowth/default_idle_8fps.gif?inline";
import a1630 from "../../assets/pokemon/gen1/meowth/default_walk_8fps.gif?inline";
import a1631 from "../../assets/pokemon/gen1/meowth/shiny_idle_8fps.gif?inline";
import a1632 from "../../assets/pokemon/gen1/meowth/shiny_walk_8fps.gif?inline";
import a1633 from "../../assets/pokemon/gen4/mesprit/default_idle_8fps.gif?inline";
import a1634 from "../../assets/pokemon/gen4/mesprit/default_walk_8fps.gif?inline";
import a1635 from "../../assets/pokemon/gen4/mesprit/shiny_idle_8fps.gif?inline";
import a1636 from "../../assets/pokemon/gen4/mesprit/shiny_walk_8fps.gif?inline";
import a1637 from "../../assets/pokemon/gen3/metagross/default_idle_8fps.gif?inline";
import a1638 from "../../assets/pokemon/gen3/metagross/default_walk_8fps.gif?inline";
import a1639 from "../../assets/pokemon/gen3/metagross/shiny_idle_8fps.gif?inline";
import a1640 from "../../assets/pokemon/gen3/metagross/shiny_walk_8fps.gif?inline";
import a1641 from "../../assets/pokemon/gen3/metang/default_idle_8fps.gif?inline";
import a1642 from "../../assets/pokemon/gen3/metang/default_walk_8fps.gif?inline";
import a1643 from "../../assets/pokemon/gen3/metang/shiny_idle_8fps.gif?inline";
import a1644 from "../../assets/pokemon/gen3/metang/shiny_walk_8fps.gif?inline";
import a1645 from "../../assets/pokemon/gen1/metapod/default_idle_8fps.gif?inline";
import a1646 from "../../assets/pokemon/gen1/metapod/default_walk_8fps.gif?inline";
import a1647 from "../../assets/pokemon/gen1/metapod/shiny_idle_8fps.gif?inline";
import a1648 from "../../assets/pokemon/gen1/metapod/shiny_walk_8fps.gif?inline";
import a1649 from "../../assets/pokemon/gen1/mew/default_idle_8fps.gif?inline";
import a1650 from "../../assets/pokemon/gen1/mew/default_walk_8fps.gif?inline";
import a1651 from "../../assets/pokemon/gen1/mew/shiny_idle_8fps.gif?inline";
import a1652 from "../../assets/pokemon/gen1/mew/shiny_walk_8fps.gif?inline";
import a1653 from "../../assets/pokemon/gen1/mewtwo/default_idle_8fps.gif?inline";
import a1654 from "../../assets/pokemon/gen1/mewtwo/default_walk_8fps.gif?inline";
import a1655 from "../../assets/pokemon/gen1/mewtwo/shiny_idle_8fps.gif?inline";
import a1656 from "../../assets/pokemon/gen1/mewtwo/shiny_walk_8fps.gif?inline";
import a1657 from "../../assets/pokemon/gen5/mienfo/default_idle_8fps.gif?inline";
import a1658 from "../../assets/pokemon/gen5/mienfo/default_walk_8fps.gif?inline";
import a1659 from "../../assets/pokemon/gen3/mightyena/default_idle_8fps.gif?inline";
import a1660 from "../../assets/pokemon/gen3/mightyena/default_walk_8fps.gif?inline";
import a1661 from "../../assets/pokemon/gen3/mightyena/shiny_idle_8fps.gif?inline";
import a1662 from "../../assets/pokemon/gen3/mightyena/shiny_walk_8fps.gif?inline";
import a1663 from "../../assets/pokemon/gen3/milotic/default_idle_8fps.gif?inline";
import a1664 from "../../assets/pokemon/gen3/milotic/default_walk_8fps.gif?inline";
import a1665 from "../../assets/pokemon/gen3/milotic/shiny_idle_8fps.gif?inline";
import a1666 from "../../assets/pokemon/gen3/milotic/shiny_walk_8fps.gif?inline";
import a1667 from "../../assets/pokemon/gen2/miltank/default_idle_8fps.gif?inline";
import a1668 from "../../assets/pokemon/gen2/miltank/default_walk_8fps.gif?inline";
import a1669 from "../../assets/pokemon/gen2/miltank/shiny_idle_8fps.gif?inline";
import a1670 from "../../assets/pokemon/gen2/miltank/shiny_walk_8fps.gif?inline";
import a1671 from "../../assets/pokemon/gen4/mimeJr/default_idle_8fps.gif?inline";
import a1672 from "../../assets/pokemon/gen4/mimeJr/default_walk_8fps.gif?inline";
import a1673 from "../../assets/pokemon/gen4/mimeJr/shiny_idle_8fps.gif?inline";
import a1674 from "../../assets/pokemon/gen4/mimeJr/shiny_walk_8fps.gif?inline";
import a1675 from "../../assets/pokemon/gen5/minccino/default_idle_8fps.gif?inline";
import a1676 from "../../assets/pokemon/gen5/minccino/default_walk_8fps.gif?inline";
import a1677 from "../../assets/pokemon/gen3/minun/default_idle_8fps.gif?inline";
import a1678 from "../../assets/pokemon/gen3/minun/default_walk_8fps.gif?inline";
import a1679 from "../../assets/pokemon/gen3/minun/shiny_idle_8fps.gif?inline";
import a1680 from "../../assets/pokemon/gen3/minun/shiny_walk_8fps.gif?inline";
import a1681 from "../../assets/pokemon/gen2/misdreavus/default_idle_8fps.gif?inline";
import a1682 from "../../assets/pokemon/gen2/misdreavus/default_walk_8fps.gif?inline";
import a1683 from "../../assets/pokemon/gen2/misdreavus/shiny_idle_8fps.gif?inline";
import a1684 from "../../assets/pokemon/gen2/misdreavus/shiny_walk_8fps.gif?inline";
import a1685 from "../../assets/pokemon/gen4/mismagius/default_idle_8fps.gif?inline";
import a1686 from "../../assets/pokemon/gen4/mismagius/default_walk_8fps.gif?inline";
import a1687 from "../../assets/pokemon/gen4/mismagius/shiny_idle_8fps.gif?inline";
import a1688 from "../../assets/pokemon/gen4/mismagius/shiny_walk_8fps.gif?inline";
import a1689 from "../../assets/pokemon/gen1/moltres/default_idle_8fps.gif?inline";
import a1690 from "../../assets/pokemon/gen1/moltres/default_walk_8fps.gif?inline";
import a1691 from "../../assets/pokemon/gen1/moltres/shiny_idle_8fps.gif?inline";
import a1692 from "../../assets/pokemon/gen1/moltres/shiny_walk_8fps.gif?inline";
import a1693 from "../../assets/pokemon/gen4/monferno/default_idle_8fps.gif?inline";
import a1694 from "../../assets/pokemon/gen4/monferno/default_walk_8fps.gif?inline";
import a1695 from "../../assets/pokemon/gen4/monferno/shiny_idle_8fps.gif?inline";
import a1696 from "../../assets/pokemon/gen4/monferno/shiny_walk_8fps.gif?inline";
import a1697 from "../../assets/pokemon/gen4/mothim/default_idle_8fps.gif?inline";
import a1698 from "../../assets/pokemon/gen4/mothim/default_walk_8fps.gif?inline";
import a1699 from "../../assets/pokemon/gen4/mothim/shiny_idle_8fps.gif?inline";
import a1700 from "../../assets/pokemon/gen4/mothim/shiny_walk_8fps.gif?inline";
import a1701 from "../../assets/pokemon/gen1/mrmime/default_idle_8fps.gif?inline";
import a1702 from "../../assets/pokemon/gen1/mrmime/default_walk_8fps.gif?inline";
import a1703 from "../../assets/pokemon/gen1/mrmime/shiny_idle_8fps.gif?inline";
import a1704 from "../../assets/pokemon/gen1/mrmime/shiny_walk_8fps.gif?inline";
import a1705 from "../../assets/pokemon/gen3/mudkip/default_idle_8fps.gif?inline";
import a1706 from "../../assets/pokemon/gen3/mudkip/default_walk_8fps.gif?inline";
import a1707 from "../../assets/pokemon/gen3/mudkip/shiny_idle_8fps.gif?inline";
import a1708 from "../../assets/pokemon/gen3/mudkip/shiny_walk_8fps.gif?inline";
import a1709 from "../../assets/pokemon/gen1/muk/default_idle_8fps.gif?inline";
import a1710 from "../../assets/pokemon/gen1/muk/default_walk_8fps.gif?inline";
import a1711 from "../../assets/pokemon/gen1/muk/shiny_idle_8fps.gif?inline";
import a1712 from "../../assets/pokemon/gen1/muk/shiny_walk_8fps.gif?inline";
import a1713 from "../../assets/pokemon/gen4/munchlax/default_idle_8fps.gif?inline";
import a1714 from "../../assets/pokemon/gen4/munchlax/default_walk_8fps.gif?inline";
import a1715 from "../../assets/pokemon/gen4/munchlax/shiny_idle_8fps.gif?inline";
import a1716 from "../../assets/pokemon/gen4/munchlax/shiny_walk_8fps.gif?inline";
import a1717 from "../../assets/pokemon/gen5/munna/default_idle_8fps.gif?inline";
import a1718 from "../../assets/pokemon/gen5/munna/default_walk_8fps.gif?inline";
import a1719 from "../../assets/pokemon/gen2/murkrow/default_idle_8fps.gif?inline";
import a1720 from "../../assets/pokemon/gen2/murkrow/default_walk_8fps.gif?inline";
import a1721 from "../../assets/pokemon/gen2/murkrow/shiny_idle_8fps.gif?inline";
import a1722 from "../../assets/pokemon/gen2/murkrow/shiny_walk_8fps.gif?inline";
import a1723 from "../../assets/pokemon/gen5/musharna/default_idle_8fps.gif?inline";
import a1724 from "../../assets/pokemon/gen5/musharna/default_walk_8fps.gif?inline";
import a1725 from "../../assets/pokemon/gen2/natu/default_idle_8fps.gif?inline";
import a1726 from "../../assets/pokemon/gen2/natu/default_walk_8fps.gif?inline";
import a1727 from "../../assets/pokemon/gen2/natu/shiny_idle_8fps.gif?inline";
import a1728 from "../../assets/pokemon/gen2/natu/shiny_walk_8fps.gif?inline";
import a1729 from "../../assets/pokemon/gen1/nidoking/default_idle_8fps.gif?inline";
import a1730 from "../../assets/pokemon/gen1/nidoking/default_walk_8fps.gif?inline";
import a1731 from "../../assets/pokemon/gen1/nidoking/shiny_idle_8fps.gif?inline";
import a1732 from "../../assets/pokemon/gen1/nidoking/shiny_walk_8fps.gif?inline";
import a1733 from "../../assets/pokemon/gen1/nidoqueen/default_idle_8fps.gif?inline";
import a1734 from "../../assets/pokemon/gen1/nidoqueen/default_walk_8fps.gif?inline";
import a1735 from "../../assets/pokemon/gen1/nidoqueen/shiny_idle_8fps.gif?inline";
import a1736 from "../../assets/pokemon/gen1/nidoqueen/shiny_walk_8fps.gif?inline";
import a1737 from "../../assets/pokemon/gen1/nidoran_female/default_idle_8fps.gif?inline";
import a1738 from "../../assets/pokemon/gen1/nidoran_female/default_walk_8fps.gif?inline";
import a1739 from "../../assets/pokemon/gen1/nidoran_female/shiny_idle_8fps.gif?inline";
import a1740 from "../../assets/pokemon/gen1/nidoran_female/shiny_walk_8fps.gif?inline";
import a1741 from "../../assets/pokemon/gen1/nidoran_male/default_idle_8fps.gif?inline";
import a1742 from "../../assets/pokemon/gen1/nidoran_male/default_walk_8fps.gif?inline";
import a1743 from "../../assets/pokemon/gen1/nidoran_male/shiny_idle_8fps.gif?inline";
import a1744 from "../../assets/pokemon/gen1/nidoran_male/shiny_walk_8fps.gif?inline";
import a1745 from "../../assets/pokemon/gen1/nidorina/default_idle_8fps.gif?inline";
import a1746 from "../../assets/pokemon/gen1/nidorina/default_walk_8fps.gif?inline";
import a1747 from "../../assets/pokemon/gen1/nidorina/shiny_idle_8fps.gif?inline";
import a1748 from "../../assets/pokemon/gen1/nidorina/shiny_walk_8fps.gif?inline";
import a1749 from "../../assets/pokemon/gen1/nidorino/default_idle_8fps.gif?inline";
import a1750 from "../../assets/pokemon/gen1/nidorino/default_walk_8fps.gif?inline";
import a1751 from "../../assets/pokemon/gen1/nidorino/shiny_idle_8fps.gif?inline";
import a1752 from "../../assets/pokemon/gen1/nidorino/shiny_walk_8fps.gif?inline";
import a1753 from "../../assets/pokemon/gen3/nincada/default_idle_8fps.gif?inline";
import a1754 from "../../assets/pokemon/gen3/nincada/default_walk_8fps.gif?inline";
import a1755 from "../../assets/pokemon/gen3/nincada/shiny_idle_8fps.gif?inline";
import a1756 from "../../assets/pokemon/gen3/nincada/shiny_walk_8fps.gif?inline";
import a1757 from "../../assets/pokemon/gen1/ninetales/default_idle_8fps.gif?inline";
import a1758 from "../../assets/pokemon/gen1/ninetales/default_walk_8fps.gif?inline";
import a1759 from "../../assets/pokemon/gen1/ninetales/shiny_idle_8fps.gif?inline";
import a1760 from "../../assets/pokemon/gen1/ninetales/shiny_walk_8fps.gif?inline";
import a1761 from "../../assets/pokemon/gen3/ninjask/default_idle_8fps.gif?inline";
import a1762 from "../../assets/pokemon/gen3/ninjask/default_walk_8fps.gif?inline";
import a1763 from "../../assets/pokemon/gen3/ninjask/shiny_idle_8fps.gif?inline";
import a1764 from "../../assets/pokemon/gen3/ninjask/shiny_walk_8fps.gif?inline";
import a1765 from "../../assets/pokemon/gen2/noctowl/default_idle_8fps.gif?inline";
import a1766 from "../../assets/pokemon/gen2/noctowl/default_walk_8fps.gif?inline";
import a1767 from "../../assets/pokemon/gen2/noctowl/shiny_idle_8fps.gif?inline";
import a1768 from "../../assets/pokemon/gen2/noctowl/shiny_walk_8fps.gif?inline";
import a1769 from "../../assets/pokemon/gen3/nosepass/default_idle_8fps.gif?inline";
import a1770 from "../../assets/pokemon/gen3/nosepass/default_walk_8fps.gif?inline";
import a1771 from "../../assets/pokemon/gen3/nosepass/shiny_idle_8fps.gif?inline";
import a1772 from "../../assets/pokemon/gen3/nosepass/shiny_walk_8fps.gif?inline";
import a1773 from "../../assets/pokemon/gen3/numel/default_idle_8fps.gif?inline";
import a1774 from "../../assets/pokemon/gen3/numel/default_walk_8fps.gif?inline";
import a1775 from "../../assets/pokemon/gen3/numel/shiny_idle_8fps.gif?inline";
import a1776 from "../../assets/pokemon/gen3/numel/shiny_walk_8fps.gif?inline";
import a1777 from "../../assets/pokemon/gen3/nuzleaf/default_idle_8fps.gif?inline";
import a1778 from "../../assets/pokemon/gen3/nuzleaf/default_walk_8fps.gif?inline";
import a1779 from "../../assets/pokemon/gen3/nuzleaf/shiny_idle_8fps.gif?inline";
import a1780 from "../../assets/pokemon/gen3/nuzleaf/shiny_walk_8fps.gif?inline";
import a1781 from "../../assets/pokemon/gen2/octillery/default_idle_8fps.gif?inline";
import a1782 from "../../assets/pokemon/gen2/octillery/default_walk_8fps.gif?inline";
import a1783 from "../../assets/pokemon/gen2/octillery/shiny_idle_8fps.gif?inline";
import a1784 from "../../assets/pokemon/gen2/octillery/shiny_walk_8fps.gif?inline";
import a1785 from "../../assets/pokemon/gen1/oddish/default_idle_8fps.gif?inline";
import a1786 from "../../assets/pokemon/gen1/oddish/default_walk_8fps.gif?inline";
import a1787 from "../../assets/pokemon/gen1/oddish/shiny_idle_8fps.gif?inline";
import a1788 from "../../assets/pokemon/gen1/oddish/shiny_walk_8fps.gif?inline";
import a1789 from "../../assets/pokemon/gen1/omanyte/default_idle_8fps.gif?inline";
import a1790 from "../../assets/pokemon/gen1/omanyte/default_walk_8fps.gif?inline";
import a1791 from "../../assets/pokemon/gen1/omanyte/shiny_idle_8fps.gif?inline";
import a1792 from "../../assets/pokemon/gen1/omanyte/shiny_walk_8fps.gif?inline";
import a1793 from "../../assets/pokemon/gen1/omastar/default_idle_8fps.gif?inline";
import a1794 from "../../assets/pokemon/gen1/omastar/default_walk_8fps.gif?inline";
import a1795 from "../../assets/pokemon/gen1/omastar/shiny_idle_8fps.gif?inline";
import a1796 from "../../assets/pokemon/gen1/omastar/shiny_walk_8fps.gif?inline";
import a1797 from "../../assets/pokemon/gen1/onix/default_idle_8fps.gif?inline";
import a1798 from "../../assets/pokemon/gen1/onix/default_walk_8fps.gif?inline";
import a1799 from "../../assets/pokemon/gen1/onix/shiny_idle_8fps.gif?inline";
import a1800 from "../../assets/pokemon/gen1/onix/shiny_walk_8fps.gif?inline";
import a1801 from "../../assets/pokemon/gen4/pachirisu/default_idle_8fps.gif?inline";
import a1802 from "../../assets/pokemon/gen4/pachirisu/default_walk_8fps.gif?inline";
import a1803 from "../../assets/pokemon/gen4/pachirisu/shiny_idle_8fps.gif?inline";
import a1804 from "../../assets/pokemon/gen4/pachirisu/shiny_walk_8fps.gif?inline";
import a1805 from "../../assets/pokemon/gen4/palkia/default_idle_8fps.gif?inline";
import a1806 from "../../assets/pokemon/gen4/palkia/default_walk_8fps.gif?inline";
import a1807 from "../../assets/pokemon/gen4/palkia/shiny_idle_8fps.gif?inline";
import a1808 from "../../assets/pokemon/gen4/palkia/shiny_walk_8fps.gif?inline";
import a1809 from "../../assets/pokemon/gen5/panpour/default_idle_8fps.gif?inline";
import a1810 from "../../assets/pokemon/gen5/panpour/default_walk_8fps.gif?inline";
import a1811 from "../../assets/pokemon/gen5/pansage/default_idle_8fps.gif?inline";
import a1812 from "../../assets/pokemon/gen5/pansage/default_walk_8fps.gif?inline";
import a1813 from "../../assets/pokemon/gen5/pansear/default_idle_8fps.gif?inline";
import a1814 from "../../assets/pokemon/gen5/pansear/default_walk_8fps.gif?inline";
import a1815 from "../../assets/pokemon/gen1/paras/default_idle_8fps.gif?inline";
import a1816 from "../../assets/pokemon/gen1/paras/default_walk_8fps.gif?inline";
import a1817 from "../../assets/pokemon/gen1/paras/shiny_idle_8fps.gif?inline";
import a1818 from "../../assets/pokemon/gen1/paras/shiny_walk_8fps.gif?inline";
import a1819 from "../../assets/pokemon/gen1/parasect/default_idle_8fps.gif?inline";
import a1820 from "../../assets/pokemon/gen1/parasect/default_walk_8fps.gif?inline";
import a1821 from "../../assets/pokemon/gen1/parasect/shiny_idle_8fps.gif?inline";
import a1822 from "../../assets/pokemon/gen1/parasect/shiny_walk_8fps.gif?inline";
import a1823 from "../../assets/pokemon/gen5/patrat/default_idle_8fps.gif?inline";
import a1824 from "../../assets/pokemon/gen5/patrat/default_walk_8fps.gif?inline";
import a1825 from "../../assets/pokemon/gen5/pawniard/default_idle_8fps.gif?inline";
import a1826 from "../../assets/pokemon/gen5/pawniard/default_walk_8fps.gif?inline";
import a1827 from "../../assets/pokemon/gen3/pelipper/default_idle_8fps.gif?inline";
import a1828 from "../../assets/pokemon/gen3/pelipper/default_walk_8fps.gif?inline";
import a1829 from "../../assets/pokemon/gen3/pelipper/shiny_idle_8fps.gif?inline";
import a1830 from "../../assets/pokemon/gen3/pelipper/shiny_walk_8fps.gif?inline";
import a1831 from "../../assets/pokemon/gen1/persian/default_idle_8fps.gif?inline";
import a1832 from "../../assets/pokemon/gen1/persian/default_walk_8fps.gif?inline";
import a1833 from "../../assets/pokemon/gen1/persian/shiny_idle_8fps.gif?inline";
import a1834 from "../../assets/pokemon/gen1/persian/shiny_walk_8fps.gif?inline";
import a1835 from "../../assets/pokemon/gen5/petilil/default_idle_8fps.gif?inline";
import a1836 from "../../assets/pokemon/gen5/petilil/default_walk_8fps.gif?inline";
import a1837 from "../../assets/pokemon/gen2/phanpy/default_idle_8fps.gif?inline";
import a1838 from "../../assets/pokemon/gen2/phanpy/default_walk_8fps.gif?inline";
import a1839 from "../../assets/pokemon/gen2/phanpy/shiny_idle_8fps.gif?inline";
import a1840 from "../../assets/pokemon/gen2/phanpy/shiny_walk_8fps.gif?inline";
import a1841 from "../../assets/pokemon/gen4/phione/default_idle_8fps.gif?inline";
import a1842 from "../../assets/pokemon/gen4/phione/default_walk_8fps.gif?inline";
import a1843 from "../../assets/pokemon/gen4/phione/shiny_idle_8fps.gif?inline";
import a1844 from "../../assets/pokemon/gen4/phione/shiny_walk_8fps.gif?inline";
import a1845 from "../../assets/pokemon/gen2/pichu/default_idle_8fps.gif?inline";
import a1846 from "../../assets/pokemon/gen2/pichu/default_walk_8fps.gif?inline";
import a1847 from "../../assets/pokemon/gen2/pichu/shiny_idle_8fps.gif?inline";
import a1848 from "../../assets/pokemon/gen2/pichu/shiny_walk_8fps.gif?inline";
import a1849 from "../../assets/pokemon/gen2/pichu_spiky_eared/default_idle_8fps.gif?inline";
import a1850 from "../../assets/pokemon/gen2/pichu_spiky_eared/default_walk_8fps.gif?inline";
import a1851 from "../../assets/pokemon/gen2/pichu_spiky_eared/default_walk_left_8fps.gif?inline";
import a1852 from "../../assets/pokemon/gen2/pichu_spiky_eared/shiny_idle_8fps.gif?inline";
import a1853 from "../../assets/pokemon/gen2/pichu_spiky_eared/shiny_walk_8fps.gif?inline";
import a1854 from "../../assets/pokemon/gen2/pichu_spiky_eared/shiny_walk_left_8fps.gif?inline";
import a1855 from "../../assets/pokemon/gen1/pidgeot/default_idle_8fps.gif?inline";
import a1856 from "../../assets/pokemon/gen1/pidgeot/default_walk_8fps.gif?inline";
import a1857 from "../../assets/pokemon/gen1/pidgeot/shiny_idle_8fps.gif?inline";
import a1858 from "../../assets/pokemon/gen1/pidgeot/shiny_walk_8fps.gif?inline";
import a1859 from "../../assets/pokemon/gen1/pidgeotto/default_idle_8fps.gif?inline";
import a1860 from "../../assets/pokemon/gen1/pidgeotto/default_walk_8fps.gif?inline";
import a1861 from "../../assets/pokemon/gen1/pidgeotto/shiny_idle_8fps.gif?inline";
import a1862 from "../../assets/pokemon/gen1/pidgeotto/shiny_walk_8fps.gif?inline";
import a1863 from "../../assets/pokemon/gen1/pidgey/default_idle_8fps.gif?inline";
import a1864 from "../../assets/pokemon/gen1/pidgey/default_walk_8fps.gif?inline";
import a1865 from "../../assets/pokemon/gen1/pidgey/shiny_idle_8fps.gif?inline";
import a1866 from "../../assets/pokemon/gen1/pidgey/shiny_walk_8fps.gif?inline";
import a1867 from "../../assets/pokemon/gen5/pidove/default_idle_8fps.gif?inline";
import a1868 from "../../assets/pokemon/gen5/pidove/default_walk_8fps.gif?inline";
import a1869 from "../../assets/pokemon/gen1/pikachu/default_idle_8fps.gif?inline";
import a1870 from "../../assets/pokemon/gen1/pikachu/default_walk_8fps.gif?inline";
import a1871 from "../../assets/pokemon/gen1/pikachu/shiny_idle_8fps.gif?inline";
import a1872 from "../../assets/pokemon/gen1/pikachu/shiny_walk_8fps.gif?inline";
import a1873 from "../../assets/pokemon/gen1/pikachu_female/default_idle_8fps.gif?inline";
import a1874 from "../../assets/pokemon/gen1/pikachu_female/default_walk_8fps.gif?inline";
import a1875 from "../../assets/pokemon/gen1/pikachu_female/shiny_idle_8fps.gif?inline";
import a1876 from "../../assets/pokemon/gen1/pikachu_female/shiny_walk_8fps.gif?inline";
import a1877 from "../../assets/pokemon/gen2/piloswine/default_idle_8fps.gif?inline";
import a1878 from "../../assets/pokemon/gen2/piloswine/default_walk_8fps.gif?inline";
import a1879 from "../../assets/pokemon/gen2/piloswine/shiny_idle_8fps.gif?inline";
import a1880 from "../../assets/pokemon/gen2/piloswine/shiny_walk_8fps.gif?inline";
import a1881 from "../../assets/pokemon/gen2/pineco/default_idle_8fps.gif?inline";
import a1882 from "../../assets/pokemon/gen2/pineco/default_walk_8fps.gif?inline";
import a1883 from "../../assets/pokemon/gen2/pineco/shiny_idle_8fps.gif?inline";
import a1884 from "../../assets/pokemon/gen2/pineco/shiny_walk_8fps.gif?inline";
import a1885 from "../../assets/pokemon/gen1/pinsir/default_idle_8fps.gif?inline";
import a1886 from "../../assets/pokemon/gen1/pinsir/default_walk_8fps.gif?inline";
import a1887 from "../../assets/pokemon/gen1/pinsir/shiny_idle_8fps.gif?inline";
import a1888 from "../../assets/pokemon/gen1/pinsir/shiny_walk_8fps.gif?inline";
import a1889 from "../../assets/pokemon/gen4/piplup/default_idle_8fps.gif?inline";
import a1890 from "../../assets/pokemon/gen4/piplup/default_walk_8fps.gif?inline";
import a1891 from "../../assets/pokemon/gen4/piplup/shiny_idle_8fps.gif?inline";
import a1892 from "../../assets/pokemon/gen4/piplup/shiny_walk_8fps.gif?inline";
import a1893 from "../../assets/pokemon/gen3/plusle/default_idle_8fps.gif?inline";
import a1894 from "../../assets/pokemon/gen3/plusle/default_walk_8fps.gif?inline";
import a1895 from "../../assets/pokemon/gen3/plusle/shiny_idle_8fps.gif?inline";
import a1896 from "../../assets/pokemon/gen3/plusle/shiny_walk_8fps.gif?inline";
import a1897 from "../../assets/pokemon/gen2/politoed/default_idle_8fps.gif?inline";
import a1898 from "../../assets/pokemon/gen2/politoed/default_walk_8fps.gif?inline";
import a1899 from "../../assets/pokemon/gen2/politoed/shiny_idle_8fps.gif?inline";
import a1900 from "../../assets/pokemon/gen2/politoed/shiny_walk_8fps.gif?inline";
import a1901 from "../../assets/pokemon/gen1/poliwag/default_idle_8fps.gif?inline";
import a1902 from "../../assets/pokemon/gen1/poliwag/default_walk_8fps.gif?inline";
import a1903 from "../../assets/pokemon/gen1/poliwag/shiny_idle_8fps.gif?inline";
import a1904 from "../../assets/pokemon/gen1/poliwag/shiny_walk_8fps.gif?inline";
import a1905 from "../../assets/pokemon/gen1/poliwhirl/default_idle_8fps.gif?inline";
import a1906 from "../../assets/pokemon/gen1/poliwhirl/default_walk_8fps.gif?inline";
import a1907 from "../../assets/pokemon/gen1/poliwhirl/shiny_idle_8fps.gif?inline";
import a1908 from "../../assets/pokemon/gen1/poliwhirl/shiny_walk_8fps.gif?inline";
import a1909 from "../../assets/pokemon/gen1/poliwrath/default_idle_8fps.gif?inline";
import a1910 from "../../assets/pokemon/gen1/poliwrath/default_walk_8fps.gif?inline";
import a1911 from "../../assets/pokemon/gen1/poliwrath/shiny_idle_8fps.gif?inline";
import a1912 from "../../assets/pokemon/gen1/poliwrath/shiny_walk_8fps.gif?inline";
import a1913 from "../../assets/pokemon/gen1/ponyta/default_idle_8fps.gif?inline";
import a1914 from "../../assets/pokemon/gen1/ponyta/default_walk_8fps.gif?inline";
import a1915 from "../../assets/pokemon/gen1/ponyta/shiny_idle_8fps.gif?inline";
import a1916 from "../../assets/pokemon/gen1/ponyta/shiny_walk_8fps.gif?inline";
import a1917 from "../../assets/pokemon/gen3/poochyena/default_idle_8fps.gif?inline";
import a1918 from "../../assets/pokemon/gen3/poochyena/default_walk_8fps.gif?inline";
import a1919 from "../../assets/pokemon/gen3/poochyena/shiny_idle_8fps.gif?inline";
import a1920 from "../../assets/pokemon/gen3/poochyena/shiny_walk_8fps.gif?inline";
import a1921 from "../../assets/pokemon/gen1/porygon/default_idle_8fps.gif?inline";
import a1922 from "../../assets/pokemon/gen1/porygon/default_walk_8fps.gif?inline";
import a1923 from "../../assets/pokemon/gen1/porygon/shiny_idle_8fps.gif?inline";
import a1924 from "../../assets/pokemon/gen1/porygon/shiny_walk_8fps.gif?inline";
import a1925 from "../../assets/pokemon/gen2/porygon2/default_idle_8fps.gif?inline";
import a1926 from "../../assets/pokemon/gen2/porygon2/default_walk_8fps.gif?inline";
import a1927 from "../../assets/pokemon/gen2/porygon2/shiny_idle_8fps.gif?inline";
import a1928 from "../../assets/pokemon/gen2/porygon2/shiny_walk_8fps.gif?inline";
import a1929 from "../../assets/pokemon/gen4/porygonZ/default_idle_8fps.gif?inline";
import a1930 from "../../assets/pokemon/gen4/porygonZ/default_walk_8fps.gif?inline";
import a1931 from "../../assets/pokemon/gen4/porygonZ/shiny_idle_8fps.gif?inline";
import a1932 from "../../assets/pokemon/gen4/porygonZ/shiny_walk_8fps.gif?inline";
import a1933 from "../../assets/pokemon/gen1/primeape/default_idle_8fps.gif?inline";
import a1934 from "../../assets/pokemon/gen1/primeape/default_walk_8fps.gif?inline";
import a1935 from "../../assets/pokemon/gen1/primeape/shiny_idle_8fps.gif?inline";
import a1936 from "../../assets/pokemon/gen1/primeape/shiny_walk_8fps.gif?inline";
import a1937 from "../../assets/pokemon/gen4/prinplup/default_idle_8fps.gif?inline";
import a1938 from "../../assets/pokemon/gen4/prinplup/default_walk_8fps.gif?inline";
import a1939 from "../../assets/pokemon/gen4/prinplup/shiny_idle_8fps.gif?inline";
import a1940 from "../../assets/pokemon/gen4/prinplup/shiny_walk_8fps.gif?inline";
import a1941 from "../../assets/pokemon/gen4/probopass/default_idle_8fps.gif?inline";
import a1942 from "../../assets/pokemon/gen4/probopass/default_walk_8fps.gif?inline";
import a1943 from "../../assets/pokemon/gen4/probopass/shiny_idle_8fps.gif?inline";
import a1944 from "../../assets/pokemon/gen4/probopass/shiny_walk_8fps.gif?inline";
import a1945 from "../../assets/pokemon/gen1/psyduck/default_idle_8fps.gif?inline";
import a1946 from "../../assets/pokemon/gen1/psyduck/default_walk_8fps.gif?inline";
import a1947 from "../../assets/pokemon/gen1/psyduck/shiny_idle_8fps.gif?inline";
import a1948 from "../../assets/pokemon/gen1/psyduck/shiny_walk_8fps.gif?inline";
import a1949 from "../../assets/pokemon/gen2/pupitar/default_idle_8fps.gif?inline";
import a1950 from "../../assets/pokemon/gen2/pupitar/default_walk_8fps.gif?inline";
import a1951 from "../../assets/pokemon/gen2/pupitar/shiny_idle_8fps.gif?inline";
import a1952 from "../../assets/pokemon/gen2/pupitar/shiny_walk_8fps.gif?inline";
import a1953 from "../../assets/pokemon/gen4/purugly/default_idle_8fps.gif?inline";
import a1954 from "../../assets/pokemon/gen4/purugly/default_walk_8fps.gif?inline";
import a1955 from "../../assets/pokemon/gen4/purugly/shiny_idle_8fps.gif?inline";
import a1956 from "../../assets/pokemon/gen4/purugly/shiny_walk_8fps.gif?inline";
import a1957 from "../../assets/pokemon/gen2/quagsire/default_idle_8fps.gif?inline";
import a1958 from "../../assets/pokemon/gen2/quagsire/default_walk_8fps.gif?inline";
import a1959 from "../../assets/pokemon/gen2/quagsire/shiny_idle_8fps.gif?inline";
import a1960 from "../../assets/pokemon/gen2/quagsire/shiny_walk_8fps.gif?inline";
import a1961 from "../../assets/pokemon/gen2/quilava/default_idle_8fps.gif?inline";
import a1962 from "../../assets/pokemon/gen2/quilava/default_walk_8fps.gif?inline";
import a1963 from "../../assets/pokemon/gen2/quilava/shiny_idle_8fps.gif?inline";
import a1964 from "../../assets/pokemon/gen2/quilava/shiny_walk_8fps.gif?inline";
import a1965 from "../../assets/pokemon/gen2/qwilfish/default_idle_8fps.gif?inline";
import a1966 from "../../assets/pokemon/gen2/qwilfish/default_walk_8fps.gif?inline";
import a1967 from "../../assets/pokemon/gen2/qwilfish/shiny_idle_8fps.gif?inline";
import a1968 from "../../assets/pokemon/gen2/qwilfish/shiny_walk_8fps.gif?inline";
import a1969 from "../../assets/pokemon/gen1/raichu/default_idle_8fps.gif?inline";
import a1970 from "../../assets/pokemon/gen1/raichu/default_walk_8fps.gif?inline";
import a1971 from "../../assets/pokemon/gen1/raichu/shiny_idle_8fps.gif?inline";
import a1972 from "../../assets/pokemon/gen1/raichu/shiny_walk_8fps.gif?inline";
import a1973 from "../../assets/pokemon/gen2/raikou/default_idle_8fps.gif?inline";
import a1974 from "../../assets/pokemon/gen2/raikou/default_walk_8fps.gif?inline";
import a1975 from "../../assets/pokemon/gen2/raikou/shiny_idle_8fps.gif?inline";
import a1976 from "../../assets/pokemon/gen2/raikou/shiny_walk_8fps.gif?inline";
import a1977 from "../../assets/pokemon/gen3/ralts/default_idle_8fps.gif?inline";
import a1978 from "../../assets/pokemon/gen3/ralts/default_walk_8fps.gif?inline";
import a1979 from "../../assets/pokemon/gen3/ralts/shiny_idle_8fps.gif?inline";
import a1980 from "../../assets/pokemon/gen3/ralts/shiny_walk_8fps.gif?inline";
import a1981 from "../../assets/pokemon/gen4/rampardos/default_idle_8fps.gif?inline";
import a1982 from "../../assets/pokemon/gen4/rampardos/default_walk_8fps.gif?inline";
import a1983 from "../../assets/pokemon/gen4/rampardos/shiny_idle_8fps.gif?inline";
import a1984 from "../../assets/pokemon/gen4/rampardos/shiny_walk_8fps.gif?inline";
import a1985 from "../../assets/pokemon/gen1/rapidash/default_idle_8fps.gif?inline";
import a1986 from "../../assets/pokemon/gen1/rapidash/default_walk_8fps.gif?inline";
import a1987 from "../../assets/pokemon/gen1/rapidash/shiny_idle_8fps.gif?inline";
import a1988 from "../../assets/pokemon/gen1/rapidash/shiny_walk_8fps.gif?inline";
import a1989 from "../../assets/pokemon/gen1/raticate/default_idle_8fps.gif?inline";
import a1990 from "../../assets/pokemon/gen1/raticate/default_walk_8fps.gif?inline";
import a1991 from "../../assets/pokemon/gen1/raticate/shiny_idle_8fps.gif?inline";
import a1992 from "../../assets/pokemon/gen1/raticate/shiny_walk_8fps.gif?inline";
import a1993 from "../../assets/pokemon/gen1/rattata/default_idle_8fps.gif?inline";
import a1994 from "../../assets/pokemon/gen1/rattata/default_walk_8fps.gif?inline";
import a1995 from "../../assets/pokemon/gen1/rattata/shiny_idle_8fps.gif?inline";
import a1996 from "../../assets/pokemon/gen1/rattata/shiny_walk_8fps.gif?inline";
import a1997 from "../../assets/pokemon/gen3/rayquaza/default_idle_8fps.gif?inline";
import a1998 from "../../assets/pokemon/gen3/rayquaza/default_walk_8fps.gif?inline";
import a1999 from "../../assets/pokemon/gen3/rayquaza/shiny_idle_8fps.gif?inline";
import a2000 from "../../assets/pokemon/gen3/rayquaza/shiny_walk_8fps.gif?inline";
import a2001 from "../../assets/pokemon/gen3/regice/default_idle_8fps.gif?inline";
import a2002 from "../../assets/pokemon/gen3/regice/default_walk_8fps.gif?inline";
import a2003 from "../../assets/pokemon/gen3/regice/shiny_idle_8fps.gif?inline";
import a2004 from "../../assets/pokemon/gen3/regice/shiny_walk_8fps.gif?inline";
import a2005 from "../../assets/pokemon/gen4/regigigas/default_idle_8fps.gif?inline";
import a2006 from "../../assets/pokemon/gen4/regigigas/default_walk_8fps.gif?inline";
import a2007 from "../../assets/pokemon/gen4/regigigas/shiny_idle_8fps.gif?inline";
import a2008 from "../../assets/pokemon/gen4/regigigas/shiny_walk_8fps.gif?inline";
import a2009 from "../../assets/pokemon/gen3/regirock/default_idle_8fps.gif?inline";
import a2010 from "../../assets/pokemon/gen3/regirock/default_walk_8fps.gif?inline";
import a2011 from "../../assets/pokemon/gen3/regirock/shiny_idle_8fps.gif?inline";
import a2012 from "../../assets/pokemon/gen3/regirock/shiny_walk_8fps.gif?inline";
import a2013 from "../../assets/pokemon/gen3/registeel/default_idle_8fps.gif?inline";
import a2014 from "../../assets/pokemon/gen3/registeel/default_walk_8fps.gif?inline";
import a2015 from "../../assets/pokemon/gen3/registeel/shiny_idle_8fps.gif?inline";
import a2016 from "../../assets/pokemon/gen3/registeel/shiny_walk_8fps.gif?inline";
import a2017 from "../../assets/pokemon/gen3/relicanth/default_idle_8fps.gif?inline";
import a2018 from "../../assets/pokemon/gen3/relicanth/default_walk_8fps.gif?inline";
import a2019 from "../../assets/pokemon/gen3/relicanth/shiny_idle_8fps.gif?inline";
import a2020 from "../../assets/pokemon/gen3/relicanth/shiny_walk_8fps.gif?inline";
import a2021 from "../../assets/pokemon/gen2/remoraid/default_idle_8fps.gif?inline";
import a2022 from "../../assets/pokemon/gen2/remoraid/default_walk_8fps.gif?inline";
import a2023 from "../../assets/pokemon/gen2/remoraid/shiny_idle_8fps.gif?inline";
import a2024 from "../../assets/pokemon/gen2/remoraid/shiny_walk_8fps.gif?inline";
import a2025 from "../../assets/pokemon/gen1/rhydon/default_idle_8fps.gif?inline";
import a2026 from "../../assets/pokemon/gen1/rhydon/default_walk_8fps.gif?inline";
import a2027 from "../../assets/pokemon/gen1/rhydon/shiny_idle_8fps.gif?inline";
import a2028 from "../../assets/pokemon/gen1/rhydon/shiny_walk_8fps.gif?inline";
import a2029 from "../../assets/pokemon/gen1/rhyhorn/default_idle_8fps.gif?inline";
import a2030 from "../../assets/pokemon/gen1/rhyhorn/default_walk_8fps.gif?inline";
import a2031 from "../../assets/pokemon/gen1/rhyhorn/shiny_idle_8fps.gif?inline";
import a2032 from "../../assets/pokemon/gen1/rhyhorn/shiny_walk_8fps.gif?inline";
import a2033 from "../../assets/pokemon/gen4/rhyperior/default_idle_8fps.gif?inline";
import a2034 from "../../assets/pokemon/gen4/rhyperior/default_walk_8fps.gif?inline";
import a2035 from "../../assets/pokemon/gen4/rhyperior/shiny_idle_8fps.gif?inline";
import a2036 from "../../assets/pokemon/gen4/rhyperior/shiny_walk_8fps.gif?inline";
import a2037 from "../../assets/pokemon/gen4/riolu/default_idle_8fps.gif?inline";
import a2038 from "../../assets/pokemon/gen4/riolu/default_walk_8fps.gif?inline";
import a2039 from "../../assets/pokemon/gen4/riolu/default_walk_left_8fps.gif?inline";
import a2040 from "../../assets/pokemon/gen4/riolu/shiny_idle_8fps.gif?inline";
import a2041 from "../../assets/pokemon/gen4/riolu/shiny_walk_8fps.gif?inline";
import a2042 from "../../assets/pokemon/gen4/riolu/shiny_walk_left_8fps.gif?inline";
import a2043 from "../../assets/pokemon/gen3/roselia/default_idle_8fps.gif?inline";
import a2044 from "../../assets/pokemon/gen3/roselia/default_walk_8fps.gif?inline";
import a2045 from "../../assets/pokemon/gen3/roselia/shiny_idle_8fps.gif?inline";
import a2046 from "../../assets/pokemon/gen3/roselia/shiny_walk_8fps.gif?inline";
import a2047 from "../../assets/pokemon/gen4/roserade/default_idle_8fps.gif?inline";
import a2048 from "../../assets/pokemon/gen4/roserade/default_walk_8fps.gif?inline";
import a2049 from "../../assets/pokemon/gen4/roserade/default_walk_left_8fps.gif?inline";
import a2050 from "../../assets/pokemon/gen4/roserade/shiny_idle_8fps.gif?inline";
import a2051 from "../../assets/pokemon/gen4/roserade/shiny_walk_8fps.gif?inline";
import a2052 from "../../assets/pokemon/gen4/roserade/shiny_walk_left_8fps.gif?inline";
import a2053 from "../../assets/pokemon/gen4/rotom/default_idle_8fps.gif?inline";
import a2054 from "../../assets/pokemon/gen4/rotom/default_walk_8fps.gif?inline";
import a2055 from "../../assets/pokemon/gen4/rotom/shiny_idle_8fps.gif?inline";
import a2056 from "../../assets/pokemon/gen4/rotom/shiny_walk_8fps.gif?inline";
import a2057 from "../../assets/pokemon/gen4/rotom_fan/default_idle_8fps.gif?inline";
import a2058 from "../../assets/pokemon/gen4/rotom_fan/default_walk_8fps.gif?inline";
import a2059 from "../../assets/pokemon/gen4/rotom_fan/shiny_idle_8fps.gif?inline";
import a2060 from "../../assets/pokemon/gen4/rotom_fan/shiny_walk_8fps.gif?inline";
import a2061 from "../../assets/pokemon/gen4/rotom_frost/default_idle_8fps.gif?inline";
import a2062 from "../../assets/pokemon/gen4/rotom_frost/default_walk_8fps.gif?inline";
import a2063 from "../../assets/pokemon/gen4/rotom_frost/shiny_idle_8fps.gif?inline";
import a2064 from "../../assets/pokemon/gen4/rotom_frost/shiny_walk_8fps.gif?inline";
import a2065 from "../../assets/pokemon/gen4/rotom_heat/default_idle_8fps.gif?inline";
import a2066 from "../../assets/pokemon/gen4/rotom_heat/default_walk_8fps.gif?inline";
import a2067 from "../../assets/pokemon/gen4/rotom_heat/shiny_idle_8fps.gif?inline";
import a2068 from "../../assets/pokemon/gen4/rotom_heat/shiny_walk_8fps.gif?inline";
import a2069 from "../../assets/pokemon/gen4/rotom_mow/default_idle_8fps.gif?inline";
import a2070 from "../../assets/pokemon/gen4/rotom_mow/default_walk_8fps.gif?inline";
import a2071 from "../../assets/pokemon/gen4/rotom_mow/shiny_idle_8fps.gif?inline";
import a2072 from "../../assets/pokemon/gen4/rotom_mow/shiny_walk_8fps.gif?inline";
import a2073 from "../../assets/pokemon/gen4/rotom_wash/default_idle_8fps.gif?inline";
import a2074 from "../../assets/pokemon/gen4/rotom_wash/default_walk_8fps.gif?inline";
import a2075 from "../../assets/pokemon/gen4/rotom_wash/default_walk_left_8fps.gif?inline";
import a2076 from "../../assets/pokemon/gen4/rotom_wash/shiny_idle_8fps.gif?inline";
import a2077 from "../../assets/pokemon/gen4/rotom_wash/shiny_walk_8fps.gif?inline";
import a2078 from "../../assets/pokemon/gen4/rotom_wash/shiny_walk_left_8fps.gif?inline";
import a2079 from "../../assets/pokemon/gen3/sableye/default_idle_8fps.gif?inline";
import a2080 from "../../assets/pokemon/gen3/sableye/default_walk_8fps.gif?inline";
import a2081 from "../../assets/pokemon/gen3/sableye/shiny_idle_8fps.gif?inline";
import a2082 from "../../assets/pokemon/gen3/sableye/shiny_walk_8fps.gif?inline";
import a2083 from "../../assets/pokemon/gen3/salamence/default_idle_8fps.gif?inline";
import a2084 from "../../assets/pokemon/gen3/salamence/default_walk_8fps.gif?inline";
import a2085 from "../../assets/pokemon/gen3/salamence/shiny_idle_8fps.gif?inline";
import a2086 from "../../assets/pokemon/gen3/salamence/shiny_walk_8fps.gif?inline";
import a2087 from "../../assets/pokemon/gen1/sandshrew/default_idle_8fps.gif?inline";
import a2088 from "../../assets/pokemon/gen1/sandshrew/default_walk_8fps.gif?inline";
import a2089 from "../../assets/pokemon/gen1/sandshrew/shiny_idle_8fps.gif?inline";
import a2090 from "../../assets/pokemon/gen1/sandshrew/shiny_walk_8fps.gif?inline";
import a2091 from "../../assets/pokemon/gen1/sandslash/default_idle_8fps.gif?inline";
import a2092 from "../../assets/pokemon/gen1/sandslash/default_walk_8fps.gif?inline";
import a2093 from "../../assets/pokemon/gen1/sandslash/shiny_idle_8fps.gif?inline";
import a2094 from "../../assets/pokemon/gen1/sandslash/shiny_walk_8fps.gif?inline";
import a2095 from "../../assets/pokemon/gen5/sawk/default_idle_8fps.gif?inline";
import a2096 from "../../assets/pokemon/gen5/sawk/default_walk_8fps.gif?inline";
import a2097 from "../../assets/pokemon/gen5/sawk/default_walk_left_8fps.gif?inline";
import a2098 from "../../assets/pokemon/gen3/sceptile/default_idle_8fps.gif?inline";
import a2099 from "../../assets/pokemon/gen3/sceptile/default_walk_8fps.gif?inline";
import a2100 from "../../assets/pokemon/gen3/sceptile/shiny_idle_8fps.gif?inline";
import a2101 from "../../assets/pokemon/gen3/sceptile/shiny_walk_8fps.gif?inline";
import a2102 from "../../assets/pokemon/gen2/scizor/default_idle_8fps.gif?inline";
import a2103 from "../../assets/pokemon/gen2/scizor/default_walk_8fps.gif?inline";
import a2104 from "../../assets/pokemon/gen2/scizor/shiny_idle_8fps.gif?inline";
import a2105 from "../../assets/pokemon/gen2/scizor/shiny_walk_8fps.gif?inline";
import a2106 from "../../assets/pokemon/gen5/scolipede/default_idle_8fps.gif?inline";
import a2107 from "../../assets/pokemon/gen5/scolipede/default_walk_8fps.gif?inline";
import a2108 from "../../assets/pokemon/gen5/scraggy/default_idle_8fps.gif?inline";
import a2109 from "../../assets/pokemon/gen5/scraggy/default_walk_8fps.gif?inline";
import a2110 from "../../assets/pokemon/gen1/scyther/default_idle_8fps.gif?inline";
import a2111 from "../../assets/pokemon/gen1/scyther/default_walk_8fps.gif?inline";
import a2112 from "../../assets/pokemon/gen1/scyther/shiny_idle_8fps.gif?inline";
import a2113 from "../../assets/pokemon/gen1/scyther/shiny_walk_8fps.gif?inline";
import a2114 from "../../assets/pokemon/gen1/seadra/default_idle_8fps.gif?inline";
import a2115 from "../../assets/pokemon/gen1/seadra/default_walk_8fps.gif?inline";
import a2116 from "../../assets/pokemon/gen1/seadra/shiny_idle_8fps.gif?inline";
import a2117 from "../../assets/pokemon/gen1/seadra/shiny_walk_8fps.gif?inline";
import a2118 from "../../assets/pokemon/gen1/seaking/default_idle_8fps.gif?inline";
import a2119 from "../../assets/pokemon/gen1/seaking/default_walk_8fps.gif?inline";
import a2120 from "../../assets/pokemon/gen1/seaking/shiny_idle_8fps.gif?inline";
import a2121 from "../../assets/pokemon/gen1/seaking/shiny_walk_8fps.gif?inline";
import a2122 from "../../assets/pokemon/gen3/sealeo/default_idle_8fps.gif?inline";
import a2123 from "../../assets/pokemon/gen3/sealeo/default_walk_8fps.gif?inline";
import a2124 from "../../assets/pokemon/gen3/sealeo/shiny_idle_8fps.gif?inline";
import a2125 from "../../assets/pokemon/gen3/sealeo/shiny_walk_8fps.gif?inline";
import a2126 from "../../assets/pokemon/gen3/seedot/default_idle_8fps.gif?inline";
import a2127 from "../../assets/pokemon/gen3/seedot/default_walk_8fps.gif?inline";
import a2128 from "../../assets/pokemon/gen3/seedot/shiny_idle_8fps.gif?inline";
import a2129 from "../../assets/pokemon/gen3/seedot/shiny_walk_8fps.gif?inline";
import a2130 from "../../assets/pokemon/gen1/seel/default_idle_8fps.gif?inline";
import a2131 from "../../assets/pokemon/gen1/seel/default_walk_8fps.gif?inline";
import a2132 from "../../assets/pokemon/gen1/seel/shiny_idle_8fps.gif?inline";
import a2133 from "../../assets/pokemon/gen1/seel/shiny_walk_8fps.gif?inline";
import a2134 from "../../assets/pokemon/gen2/sentret/default_idle_8fps.gif?inline";
import a2135 from "../../assets/pokemon/gen2/sentret/default_walk_8fps.gif?inline";
import a2136 from "../../assets/pokemon/gen2/sentret/shiny_idle_8fps.gif?inline";
import a2137 from "../../assets/pokemon/gen2/sentret/shiny_walk_8fps.gif?inline";
import a2138 from "../../assets/pokemon/gen3/seviper/default_idle_8fps.gif?inline";
import a2139 from "../../assets/pokemon/gen3/seviper/default_walk_8fps.gif?inline";
import a2140 from "../../assets/pokemon/gen3/seviper/shiny_idle_8fps.gif?inline";
import a2141 from "../../assets/pokemon/gen3/seviper/shiny_walk_8fps.gif?inline";
import a2142 from "../../assets/pokemon/gen3/sharpedo/default_idle_8fps.gif?inline";
import a2143 from "../../assets/pokemon/gen3/sharpedo/default_walk_8fps.gif?inline";
import a2144 from "../../assets/pokemon/gen3/sharpedo/shiny_idle_8fps.gif?inline";
import a2145 from "../../assets/pokemon/gen3/sharpedo/shiny_walk_8fps.gif?inline";
import a2146 from "../../assets/pokemon/gen4/shaymin/default_idle_8fps.gif?inline";
import a2147 from "../../assets/pokemon/gen4/shaymin/default_walk_8fps.gif?inline";
import a2148 from "../../assets/pokemon/gen4/shaymin/shiny_idle_8fps.gif?inline";
import a2149 from "../../assets/pokemon/gen4/shaymin/shiny_walk_8fps.gif?inline";
import a2150 from "../../assets/pokemon/gen4/shaymin_sky/default_idle_8fps.gif?inline";
import a2151 from "../../assets/pokemon/gen4/shaymin_sky/default_walk_8fps.gif?inline";
import a2152 from "../../assets/pokemon/gen4/shaymin_sky/default_walk_left_8fps.gif?inline";
import a2153 from "../../assets/pokemon/gen4/shaymin_sky/shiny_idle_8fps.gif?inline";
import a2154 from "../../assets/pokemon/gen4/shaymin_sky/shiny_walk_8fps.gif?inline";
import a2155 from "../../assets/pokemon/gen4/shaymin_sky/shiny_walk_left_8fps.gif?inline";
import a2156 from "../../assets/pokemon/gen3/shedinja/default_idle_8fps.gif?inline";
import a2157 from "../../assets/pokemon/gen3/shedinja/default_walk_8fps.gif?inline";
import a2158 from "../../assets/pokemon/gen3/shedinja/shiny_idle_8fps.gif?inline";
import a2159 from "../../assets/pokemon/gen3/shedinja/shiny_walk_8fps.gif?inline";
import a2160 from "../../assets/pokemon/gen3/shelgon/default_idle_8fps.gif?inline";
import a2161 from "../../assets/pokemon/gen3/shelgon/default_walk_8fps.gif?inline";
import a2162 from "../../assets/pokemon/gen3/shelgon/shiny_idle_8fps.gif?inline";
import a2163 from "../../assets/pokemon/gen3/shelgon/shiny_walk_8fps.gif?inline";
import a2164 from "../../assets/pokemon/gen1/shellder/default_idle_8fps.gif?inline";
import a2165 from "../../assets/pokemon/gen1/shellder/default_walk_8fps.gif?inline";
import a2166 from "../../assets/pokemon/gen1/shellder/shiny_idle_8fps.gif?inline";
import a2167 from "../../assets/pokemon/gen1/shellder/shiny_walk_8fps.gif?inline";
import a2168 from "../../assets/pokemon/gen4/shellos_east/default_idle_8fps.gif?inline";
import a2169 from "../../assets/pokemon/gen4/shellos_east/default_walk_8fps.gif?inline";
import a2170 from "../../assets/pokemon/gen4/shellos_east/shiny_idle_8fps.gif?inline";
import a2171 from "../../assets/pokemon/gen4/shellos_east/shiny_walk_8fps.gif?inline";
import a2172 from "../../assets/pokemon/gen4/shellos_west/default_idle_8fps.gif?inline";
import a2173 from "../../assets/pokemon/gen4/shellos_west/default_walk_8fps.gif?inline";
import a2174 from "../../assets/pokemon/gen4/shellos_west/shiny_idle_8fps.gif?inline";
import a2175 from "../../assets/pokemon/gen4/shellos_west/shiny_walk_8fps.gif?inline";
import a2176 from "../../assets/pokemon/gen5/shelmet/default_idle_8fps.gif?inline";
import a2177 from "../../assets/pokemon/gen5/shelmet/default_walk_8fps.gif?inline";
import a2178 from "../../assets/pokemon/gen4/shieldon/default_idle_8fps.gif?inline";
import a2179 from "../../assets/pokemon/gen4/shieldon/default_walk_8fps.gif?inline";
import a2180 from "../../assets/pokemon/gen4/shieldon/shiny_idle_8fps.gif?inline";
import a2181 from "../../assets/pokemon/gen4/shieldon/shiny_walk_8fps.gif?inline";
import a2182 from "../../assets/pokemon/gen3/shiftry/default_idle_8fps.gif?inline";
import a2183 from "../../assets/pokemon/gen3/shiftry/default_walk_8fps.gif?inline";
import a2184 from "../../assets/pokemon/gen3/shiftry/shiny_idle_8fps.gif?inline";
import a2185 from "../../assets/pokemon/gen3/shiftry/shiny_walk_8fps.gif?inline";
import a2186 from "../../assets/pokemon/gen4/shinx/default_idle_8fps.gif?inline";
import a2187 from "../../assets/pokemon/gen4/shinx/default_walk_8fps.gif?inline";
import a2188 from "../../assets/pokemon/gen4/shinx/shiny_idle_8fps.gif?inline";
import a2189 from "../../assets/pokemon/gen4/shinx/shiny_walk_8fps.gif?inline";
import a2190 from "../../assets/pokemon/gen3/shroomish/default_idle_8fps.gif?inline";
import a2191 from "../../assets/pokemon/gen3/shroomish/default_walk_8fps.gif?inline";
import a2192 from "../../assets/pokemon/gen3/shroomish/shiny_idle_8fps.gif?inline";
import a2193 from "../../assets/pokemon/gen3/shroomish/shiny_walk_8fps.gif?inline";
import a2194 from "../../assets/pokemon/gen2/shuckle/default_idle_8fps.gif?inline";
import a2195 from "../../assets/pokemon/gen2/shuckle/default_walk_8fps.gif?inline";
import a2196 from "../../assets/pokemon/gen2/shuckle/shiny_idle_8fps.gif?inline";
import a2197 from "../../assets/pokemon/gen2/shuckle/shiny_walk_8fps.gif?inline";
import a2198 from "../../assets/pokemon/gen3/shuppet/default_idle_8fps.gif?inline";
import a2199 from "../../assets/pokemon/gen3/shuppet/default_walk_8fps.gif?inline";
import a2200 from "../../assets/pokemon/gen3/shuppet/shiny_idle_8fps.gif?inline";
import a2201 from "../../assets/pokemon/gen3/shuppet/shiny_walk_8fps.gif?inline";
import a2202 from "../../assets/pokemon/gen5/sigilyph/default_idle_8fps.gif?inline";
import a2203 from "../../assets/pokemon/gen5/sigilyph/default_walk_8fps.gif?inline";
import a2204 from "../../assets/pokemon/gen3/silcoon/default_idle_8fps.gif?inline";
import a2205 from "../../assets/pokemon/gen3/silcoon/default_walk_8fps.gif?inline";
import a2206 from "../../assets/pokemon/gen3/silcoon/shiny_idle_8fps.gif?inline";
import a2207 from "../../assets/pokemon/gen3/silcoon/shiny_walk_8fps.gif?inline";
import a2208 from "../../assets/pokemon/gen2/skarmory/default_idle_8fps.gif?inline";
import a2209 from "../../assets/pokemon/gen2/skarmory/default_walk_8fps.gif?inline";
import a2210 from "../../assets/pokemon/gen2/skarmory/shiny_idle_8fps.gif?inline";
import a2211 from "../../assets/pokemon/gen2/skarmory/shiny_walk_8fps.gif?inline";
import a2212 from "../../assets/pokemon/gen2/skiploom/default_idle_8fps.gif?inline";
import a2213 from "../../assets/pokemon/gen2/skiploom/default_walk_8fps.gif?inline";
import a2214 from "../../assets/pokemon/gen2/skiploom/shiny_idle_8fps.gif?inline";
import a2215 from "../../assets/pokemon/gen2/skiploom/shiny_walk_8fps.gif?inline";
import a2216 from "../../assets/pokemon/gen3/skitty/default_idle_8fps.gif?inline";
import a2217 from "../../assets/pokemon/gen3/skitty/default_walk_8fps.gif?inline";
import a2218 from "../../assets/pokemon/gen3/skitty/shiny_idle_8fps.gif?inline";
import a2219 from "../../assets/pokemon/gen3/skitty/shiny_walk_8fps.gif?inline";
import a2220 from "../../assets/pokemon/gen4/skorupi/default_idle_8fps.gif?inline";
import a2221 from "../../assets/pokemon/gen4/skorupi/default_walk_8fps.gif?inline";
import a2222 from "../../assets/pokemon/gen4/skorupi/shiny_idle_8fps.gif?inline";
import a2223 from "../../assets/pokemon/gen4/skorupi/shiny_walk_8fps.gif?inline";
import a2224 from "../../assets/pokemon/gen4/skuntank/default_idle_8fps.gif?inline";
import a2225 from "../../assets/pokemon/gen4/skuntank/default_walk_8fps.gif?inline";
import a2226 from "../../assets/pokemon/gen4/skuntank/shiny_idle_8fps.gif?inline";
import a2227 from "../../assets/pokemon/gen4/skuntank/shiny_walk_8fps.gif?inline";
import a2228 from "../../assets/pokemon/gen3/slaking/default_idle_8fps.gif?inline";
import a2229 from "../../assets/pokemon/gen3/slaking/default_walk_8fps.gif?inline";
import a2230 from "../../assets/pokemon/gen3/slaking/shiny_idle_8fps.gif?inline";
import a2231 from "../../assets/pokemon/gen3/slaking/shiny_walk_8fps.gif?inline";
import a2232 from "../../assets/pokemon/gen3/slakoth/default_idle_8fps.gif?inline";
import a2233 from "../../assets/pokemon/gen3/slakoth/default_walk_8fps.gif?inline";
import a2234 from "../../assets/pokemon/gen3/slakoth/shiny_idle_8fps.gif?inline";
import a2235 from "../../assets/pokemon/gen3/slakoth/shiny_walk_8fps.gif?inline";
import a2236 from "../../assets/pokemon/gen1/slowbro/default_idle_8fps.gif?inline";
import a2237 from "../../assets/pokemon/gen1/slowbro/default_walk_8fps.gif?inline";
import a2238 from "../../assets/pokemon/gen1/slowbro/shiny_idle_8fps.gif?inline";
import a2239 from "../../assets/pokemon/gen1/slowbro/shiny_walk_8fps.gif?inline";
import a2240 from "../../assets/pokemon/gen2/slowking/default_idle_8fps.gif?inline";
import a2241 from "../../assets/pokemon/gen2/slowking/default_walk_8fps.gif?inline";
import a2242 from "../../assets/pokemon/gen2/slowking/shiny_idle_8fps.gif?inline";
import a2243 from "../../assets/pokemon/gen2/slowking/shiny_walk_8fps.gif?inline";
import a2244 from "../../assets/pokemon/gen1/slowpoke/default_idle_8fps.gif?inline";
import a2245 from "../../assets/pokemon/gen1/slowpoke/default_walk_8fps.gif?inline";
import a2246 from "../../assets/pokemon/gen1/slowpoke/shiny_idle_8fps.gif?inline";
import a2247 from "../../assets/pokemon/gen1/slowpoke/shiny_walk_8fps.gif?inline";
import a2248 from "../../assets/pokemon/gen2/slugma/default_idle_8fps.gif?inline";
import a2249 from "../../assets/pokemon/gen2/slugma/default_walk_8fps.gif?inline";
import a2250 from "../../assets/pokemon/gen2/slugma/shiny_idle_8fps.gif?inline";
import a2251 from "../../assets/pokemon/gen2/slugma/shiny_walk_8fps.gif?inline";
import a2252 from "../../assets/pokemon/gen2/smeargle/default_idle_8fps.gif?inline";
import a2253 from "../../assets/pokemon/gen2/smeargle/default_walk_8fps.gif?inline";
import a2254 from "../../assets/pokemon/gen2/smeargle/shiny_idle_8fps.gif?inline";
import a2255 from "../../assets/pokemon/gen2/smeargle/shiny_walk_8fps.gif?inline";
import a2256 from "../../assets/pokemon/gen2/smoochum/default_idle_8fps.gif?inline";
import a2257 from "../../assets/pokemon/gen2/smoochum/default_walk_8fps.gif?inline";
import a2258 from "../../assets/pokemon/gen2/smoochum/shiny_idle_8fps.gif?inline";
import a2259 from "../../assets/pokemon/gen2/smoochum/shiny_walk_8fps.gif?inline";
import a2260 from "../../assets/pokemon/gen2/sneasel/default_idle_8fps.gif?inline";
import a2261 from "../../assets/pokemon/gen2/sneasel/default_walk_8fps.gif?inline";
import a2262 from "../../assets/pokemon/gen2/sneasel/shiny_idle_8fps.gif?inline";
import a2263 from "../../assets/pokemon/gen2/sneasel/shiny_walk_8fps.gif?inline";
import a2264 from "../../assets/pokemon/gen1/snorlax/default_idle_8fps.gif?inline";
import a2265 from "../../assets/pokemon/gen1/snorlax/default_walk_8fps.gif?inline";
import a2266 from "../../assets/pokemon/gen1/snorlax/shiny_idle_8fps.gif?inline";
import a2267 from "../../assets/pokemon/gen1/snorlax/shiny_walk_8fps.gif?inline";
import a2268 from "../../assets/pokemon/gen3/snorunt/default_idle_8fps.gif?inline";
import a2269 from "../../assets/pokemon/gen3/snorunt/default_walk_8fps.gif?inline";
import a2270 from "../../assets/pokemon/gen3/snorunt/shiny_idle_8fps.gif?inline";
import a2271 from "../../assets/pokemon/gen3/snorunt/shiny_walk_8fps.gif?inline";
import a2272 from "../../assets/pokemon/gen4/snover/default_idle_8fps.gif?inline";
import a2273 from "../../assets/pokemon/gen4/snover/default_walk_8fps.gif?inline";
import a2274 from "../../assets/pokemon/gen4/snover/shiny_idle_8fps.gif?inline";
import a2275 from "../../assets/pokemon/gen4/snover/shiny_walk_8fps.gif?inline";
import a2276 from "../../assets/pokemon/gen2/snubbull/default_idle_8fps.gif?inline";
import a2277 from "../../assets/pokemon/gen2/snubbull/default_walk_8fps.gif?inline";
import a2278 from "../../assets/pokemon/gen2/snubbull/shiny_idle_8fps.gif?inline";
import a2279 from "../../assets/pokemon/gen2/snubbull/shiny_walk_8fps.gif?inline";
import a2280 from "../../assets/pokemon/gen3/solrock/default_idle_8fps.gif?inline";
import a2281 from "../../assets/pokemon/gen3/solrock/default_walk_8fps.gif?inline";
import a2282 from "../../assets/pokemon/gen3/solrock/shiny_idle_8fps.gif?inline";
import a2283 from "../../assets/pokemon/gen3/solrock/shiny_walk_8fps.gif?inline";
import a2284 from "../../assets/pokemon/gen1/spearow/default_idle_8fps.gif?inline";
import a2285 from "../../assets/pokemon/gen1/spearow/default_walk_8fps.gif?inline";
import a2286 from "../../assets/pokemon/gen1/spearow/shiny_idle_8fps.gif?inline";
import a2287 from "../../assets/pokemon/gen1/spearow/shiny_walk_8fps.gif?inline";
import a2288 from "../../assets/pokemon/gen3/spheal/default_idle_8fps.gif?inline";
import a2289 from "../../assets/pokemon/gen3/spheal/default_walk_8fps.gif?inline";
import a2290 from "../../assets/pokemon/gen3/spheal/shiny_idle_8fps.gif?inline";
import a2291 from "../../assets/pokemon/gen3/spheal/shiny_walk_8fps.gif?inline";
import a2292 from "../../assets/pokemon/gen2/spinarak/default_idle_8fps.gif?inline";
import a2293 from "../../assets/pokemon/gen2/spinarak/default_walk_8fps.gif?inline";
import a2294 from "../../assets/pokemon/gen2/spinarak/shiny_idle_8fps.gif?inline";
import a2295 from "../../assets/pokemon/gen2/spinarak/shiny_walk_8fps.gif?inline";
import a2296 from "../../assets/pokemon/gen3/spinda/default_idle_8fps.gif?inline";
import a2297 from "../../assets/pokemon/gen3/spinda/default_walk_8fps.gif?inline";
import a2298 from "../../assets/pokemon/gen3/spinda/shiny_idle_8fps.gif?inline";
import a2299 from "../../assets/pokemon/gen3/spinda/shiny_walk_8fps.gif?inline";
import a2300 from "../../assets/pokemon/gen4/spiritomb/default_idle_8fps.gif?inline";
import a2301 from "../../assets/pokemon/gen4/spiritomb/default_walk_8fps.gif?inline";
import a2302 from "../../assets/pokemon/gen4/spiritomb/shiny_idle_8fps.gif?inline";
import a2303 from "../../assets/pokemon/gen4/spiritomb/shiny_walk_8fps.gif?inline";
import a2304 from "../../assets/pokemon/gen3/spoink/default_idle_8fps.gif?inline";
import a2305 from "../../assets/pokemon/gen3/spoink/default_walk_8fps.gif?inline";
import a2306 from "../../assets/pokemon/gen3/spoink/shiny_idle_8fps.gif?inline";
import a2307 from "../../assets/pokemon/gen3/spoink/shiny_walk_8fps.gif?inline";
import a2308 from "../../assets/pokemon/gen1/squirtle/default_idle_8fps.gif?inline";
import a2309 from "../../assets/pokemon/gen1/squirtle/default_walk_8fps.gif?inline";
import a2310 from "../../assets/pokemon/gen1/squirtle/shiny_idle_8fps.gif?inline";
import a2311 from "../../assets/pokemon/gen1/squirtle/shiny_walk_8fps.gif?inline";
import a2312 from "../../assets/pokemon/gen2/stantler/default_idle_8fps.gif?inline";
import a2313 from "../../assets/pokemon/gen2/stantler/default_walk_8fps.gif?inline";
import a2314 from "../../assets/pokemon/gen2/stantler/shiny_idle_8fps.gif?inline";
import a2315 from "../../assets/pokemon/gen2/stantler/shiny_walk_8fps.gif?inline";
import a2316 from "../../assets/pokemon/gen4/staraptor/default_idle_8fps.gif?inline";
import a2317 from "../../assets/pokemon/gen4/staraptor/default_walk_8fps.gif?inline";
import a2318 from "../../assets/pokemon/gen4/staraptor/shiny_idle_8fps.gif?inline";
import a2319 from "../../assets/pokemon/gen4/staraptor/shiny_walk_8fps.gif?inline";
import a2320 from "../../assets/pokemon/gen4/staravia/default_idle_8fps.gif?inline";
import a2321 from "../../assets/pokemon/gen4/staravia/default_walk_8fps.gif?inline";
import a2322 from "../../assets/pokemon/gen4/staravia/shiny_idle_8fps.gif?inline";
import a2323 from "../../assets/pokemon/gen4/staravia/shiny_walk_8fps.gif?inline";
import a2324 from "../../assets/pokemon/gen4/starly/default_idle_8fps.gif?inline";
import a2325 from "../../assets/pokemon/gen4/starly/default_walk_8fps.gif?inline";
import a2326 from "../../assets/pokemon/gen4/starly/shiny_idle_8fps.gif?inline";
import a2327 from "../../assets/pokemon/gen4/starly/shiny_walk_8fps.gif?inline";
import a2328 from "../../assets/pokemon/gen1/starmie/default_idle_8fps.gif?inline";
import a2329 from "../../assets/pokemon/gen1/starmie/default_walk_8fps.gif?inline";
import a2330 from "../../assets/pokemon/gen1/starmie/shiny_idle_8fps.gif?inline";
import a2331 from "../../assets/pokemon/gen1/starmie/shiny_walk_8fps.gif?inline";
import a2332 from "../../assets/pokemon/gen1/staryu/default_idle_8fps.gif?inline";
import a2333 from "../../assets/pokemon/gen1/staryu/default_walk_8fps.gif?inline";
import a2334 from "../../assets/pokemon/gen1/staryu/shiny_idle_8fps.gif?inline";
import a2335 from "../../assets/pokemon/gen1/staryu/shiny_walk_8fps.gif?inline";
import a2336 from "../../assets/pokemon/gen2/steelix/default_idle_8fps.gif?inline";
import a2337 from "../../assets/pokemon/gen2/steelix/default_walk_8fps.gif?inline";
import a2338 from "../../assets/pokemon/gen2/steelix/shiny_idle_8fps.gif?inline";
import a2339 from "../../assets/pokemon/gen2/steelix/shiny_walk_8fps.gif?inline";
import a2340 from "../../assets/pokemon/gen2/steelix_female/default_idle_8fps.gif?inline";
import a2341 from "../../assets/pokemon/gen2/steelix_female/default_walk_8fps.gif?inline";
import a2342 from "../../assets/pokemon/gen2/steelix_female/shiny_idle_8fps.gif?inline";
import a2343 from "../../assets/pokemon/gen2/steelix_female/shiny_walk_8fps.gif?inline";
import a2344 from "../../assets/pokemon/gen5/stunfisk/default_idle_8fps.gif?inline";
import a2345 from "../../assets/pokemon/gen5/stunfisk/default_walk_8fps.gif?inline";
import a2346 from "../../assets/pokemon/gen4/stunky/default_idle_8fps.gif?inline";
import a2347 from "../../assets/pokemon/gen4/stunky/default_walk_8fps.gif?inline";
import a2348 from "../../assets/pokemon/gen4/stunky/shiny_idle_8fps.gif?inline";
import a2349 from "../../assets/pokemon/gen4/stunky/shiny_walk_8fps.gif?inline";
import a2350 from "../../assets/pokemon/gen2/sudowoodo/default_idle_8fps.gif?inline";
import a2351 from "../../assets/pokemon/gen2/sudowoodo/default_walk_8fps.gif?inline";
import a2352 from "../../assets/pokemon/gen2/sudowoodo/shiny_idle_8fps.gif?inline";
import a2353 from "../../assets/pokemon/gen2/sudowoodo/shiny_walk_8fps.gif?inline";
import a2354 from "../../assets/pokemon/gen2/suicune/default_idle_8fps.gif?inline";
import a2355 from "../../assets/pokemon/gen2/suicune/default_walk_8fps.gif?inline";
import a2356 from "../../assets/pokemon/gen2/suicune/shiny_idle_8fps.gif?inline";
import a2357 from "../../assets/pokemon/gen2/suicune/shiny_walk_8fps.gif?inline";
import a2358 from "../../assets/pokemon/gen2/sunflora/default_idle_8fps.gif?inline";
import a2359 from "../../assets/pokemon/gen2/sunflora/default_walk_8fps.gif?inline";
import a2360 from "../../assets/pokemon/gen2/sunflora/shiny_idle_8fps.gif?inline";
import a2361 from "../../assets/pokemon/gen2/sunflora/shiny_walk_8fps.gif?inline";
import a2362 from "../../assets/pokemon/gen2/sunkern/default_idle_8fps.gif?inline";
import a2363 from "../../assets/pokemon/gen2/sunkern/default_walk_8fps.gif?inline";
import a2364 from "../../assets/pokemon/gen2/sunkern/shiny_idle_8fps.gif?inline";
import a2365 from "../../assets/pokemon/gen2/sunkern/shiny_walk_8fps.gif?inline";
import a2366 from "../../assets/pokemon/gen3/surskit/default_idle_8fps.gif?inline";
import a2367 from "../../assets/pokemon/gen3/surskit/default_walk_8fps.gif?inline";
import a2368 from "../../assets/pokemon/gen3/surskit/shiny_idle_8fps.gif?inline";
import a2369 from "../../assets/pokemon/gen3/surskit/shiny_walk_8fps.gif?inline";
import a2370 from "../../assets/pokemon/gen3/swablu/default_idle_8fps.gif?inline";
import a2371 from "../../assets/pokemon/gen3/swablu/default_walk_8fps.gif?inline";
import a2372 from "../../assets/pokemon/gen3/swablu/shiny_idle_8fps.gif?inline";
import a2373 from "../../assets/pokemon/gen3/swablu/shiny_walk_8fps.gif?inline";
import a2374 from "../../assets/pokemon/gen3/swalot/default_idle_8fps.gif?inline";
import a2375 from "../../assets/pokemon/gen3/swalot/default_walk_8fps.gif?inline";
import a2376 from "../../assets/pokemon/gen3/swalot/shiny_idle_8fps.gif?inline";
import a2377 from "../../assets/pokemon/gen3/swalot/shiny_walk_8fps.gif?inline";
import a2378 from "../../assets/pokemon/gen3/swampert/default_idle_8fps.gif?inline";
import a2379 from "../../assets/pokemon/gen3/swampert/default_walk_8fps.gif?inline";
import a2380 from "../../assets/pokemon/gen3/swampert/shiny_idle_8fps.gif?inline";
import a2381 from "../../assets/pokemon/gen3/swampert/shiny_walk_8fps.gif?inline";
import a2382 from "../../assets/pokemon/gen3/swellow/default_idle_8fps.gif?inline";
import a2383 from "../../assets/pokemon/gen3/swellow/default_walk_8fps.gif?inline";
import a2384 from "../../assets/pokemon/gen3/swellow/shiny_idle_8fps.gif?inline";
import a2385 from "../../assets/pokemon/gen3/swellow/shiny_walk_8fps.gif?inline";
import a2386 from "../../assets/pokemon/gen2/swinub/default_idle_8fps.gif?inline";
import a2387 from "../../assets/pokemon/gen2/swinub/default_walk_8fps.gif?inline";
import a2388 from "../../assets/pokemon/gen2/swinub/shiny_idle_8fps.gif?inline";
import a2389 from "../../assets/pokemon/gen2/swinub/shiny_walk_8fps.gif?inline";
import a2390 from "../../assets/pokemon/gen3/taillow/default_idle_8fps.gif?inline";
import a2391 from "../../assets/pokemon/gen3/taillow/default_walk_8fps.gif?inline";
import a2392 from "../../assets/pokemon/gen3/taillow/shiny_idle_8fps.gif?inline";
import a2393 from "../../assets/pokemon/gen3/taillow/shiny_walk_8fps.gif?inline";
import a2394 from "../../assets/pokemon/gen1/tangela/default_idle_8fps.gif?inline";
import a2395 from "../../assets/pokemon/gen1/tangela/default_walk_8fps.gif?inline";
import a2396 from "../../assets/pokemon/gen1/tangela/shiny_idle_8fps.gif?inline";
import a2397 from "../../assets/pokemon/gen1/tangela/shiny_walk_8fps.gif?inline";
import a2398 from "../../assets/pokemon/gen4/tangrowth/default_idle_8fps.gif?inline";
import a2399 from "../../assets/pokemon/gen4/tangrowth/default_walk_8fps.gif?inline";
import a2400 from "../../assets/pokemon/gen4/tangrowth/shiny_idle_8fps.gif?inline";
import a2401 from "../../assets/pokemon/gen4/tangrowth/shiny_walk_8fps.gif?inline";
import a2402 from "../../assets/pokemon/gen1/tauros/default_idle_8fps.gif?inline";
import a2403 from "../../assets/pokemon/gen1/tauros/default_walk_8fps.gif?inline";
import a2404 from "../../assets/pokemon/gen1/tauros/shiny_idle_8fps.gif?inline";
import a2405 from "../../assets/pokemon/gen1/tauros/shiny_walk_8fps.gif?inline";
import a2406 from "../../assets/pokemon/gen2/teddiursa/default_idle_8fps.gif?inline";
import a2407 from "../../assets/pokemon/gen2/teddiursa/default_walk_8fps.gif?inline";
import a2408 from "../../assets/pokemon/gen2/teddiursa/shiny_idle_8fps.gif?inline";
import a2409 from "../../assets/pokemon/gen2/teddiursa/shiny_walk_8fps.gif?inline";
import a2410 from "../../assets/pokemon/gen1/tentacool/default_idle_8fps.gif?inline";
import a2411 from "../../assets/pokemon/gen1/tentacool/default_walk_8fps.gif?inline";
import a2412 from "../../assets/pokemon/gen1/tentacool/shiny_idle_8fps.gif?inline";
import a2413 from "../../assets/pokemon/gen1/tentacool/shiny_walk_8fps.gif?inline";
import a2414 from "../../assets/pokemon/gen1/tentacruel/default_idle_8fps.gif?inline";
import a2415 from "../../assets/pokemon/gen1/tentacruel/default_walk_8fps.gif?inline";
import a2416 from "../../assets/pokemon/gen1/tentacruel/shiny_idle_8fps.gif?inline";
import a2417 from "../../assets/pokemon/gen1/tentacruel/shiny_walk_8fps.gif?inline";
import a2418 from "../../assets/pokemon/gen5/terrakion/default_idle_8fps.gif?inline";
import a2419 from "../../assets/pokemon/gen5/terrakion/default_walk_8fps.gif?inline";
import a2420 from "../../assets/pokemon/gen5/throh/default_idle_8fps.gif?inline";
import a2421 from "../../assets/pokemon/gen5/throh/default_walk_8fps.gif?inline";
import a2422 from "../../assets/pokemon/gen5/tirtouga/default_idle_8fps.gif?inline";
import a2423 from "../../assets/pokemon/gen5/tirtouga/default_walk_8fps.gif?inline";
import a2424 from "../../assets/pokemon/gen4/togekiss/default_idle_8fps.gif?inline";
import a2425 from "../../assets/pokemon/gen4/togekiss/default_walk_8fps.gif?inline";
import a2426 from "../../assets/pokemon/gen4/togekiss/default_walk_left_8fps.gif?inline";
import a2427 from "../../assets/pokemon/gen4/togekiss/shiny_idle_8fps.gif?inline";
import a2428 from "../../assets/pokemon/gen4/togekiss/shiny_walk_8fps.gif?inline";
import a2429 from "../../assets/pokemon/gen4/togekiss/shiny_walk_left_8fps.gif?inline";
import a2430 from "../../assets/pokemon/gen2/togepi/default_idle_8fps.gif?inline";
import a2431 from "../../assets/pokemon/gen2/togepi/default_walk_8fps.gif?inline";
import a2432 from "../../assets/pokemon/gen2/togepi/shiny_idle_8fps.gif?inline";
import a2433 from "../../assets/pokemon/gen2/togepi/shiny_walk_8fps.gif?inline";
import a2434 from "../../assets/pokemon/gen2/togetic/default_idle_8fps.gif?inline";
import a2435 from "../../assets/pokemon/gen2/togetic/default_walk_8fps.gif?inline";
import a2436 from "../../assets/pokemon/gen2/togetic/shiny_idle_8fps.gif?inline";
import a2437 from "../../assets/pokemon/gen2/togetic/shiny_walk_8fps.gif?inline";
import a2438 from "../../assets/pokemon/gen3/torchic/default_idle_8fps.gif?inline";
import a2439 from "../../assets/pokemon/gen3/torchic/default_walk_8fps.gif?inline";
import a2440 from "../../assets/pokemon/gen3/torchic/shiny_idle_8fps.gif?inline";
import a2441 from "../../assets/pokemon/gen3/torchic/shiny_walk_8fps.gif?inline";
import a2442 from "../../assets/pokemon/gen3/torkoal/default_idle_8fps.gif?inline";
import a2443 from "../../assets/pokemon/gen3/torkoal/default_walk_8fps.gif?inline";
import a2444 from "../../assets/pokemon/gen3/torkoal/shiny_idle_8fps.gif?inline";
import a2445 from "../../assets/pokemon/gen3/torkoal/shiny_walk_8fps.gif?inline";
import a2446 from "../../assets/pokemon/gen4/torterra/default_idle_8fps.gif?inline";
import a2447 from "../../assets/pokemon/gen4/torterra/default_walk_8fps.gif?inline";
import a2448 from "../../assets/pokemon/gen4/torterra/default_walk_left_8fps.gif?inline";
import a2449 from "../../assets/pokemon/gen4/torterra/shiny_idle_8fps.gif?inline";
import a2450 from "../../assets/pokemon/gen4/torterra/shiny_walk_8fps.gif?inline";
import a2451 from "../../assets/pokemon/gen4/torterra/shiny_walk_left_8fps.gif?inline";
import a2452 from "../../assets/pokemon/gen2/totodile/default_idle_8fps.gif?inline";
import a2453 from "../../assets/pokemon/gen2/totodile/default_walk_8fps.gif?inline";
import a2454 from "../../assets/pokemon/gen2/totodile/shiny_idle_8fps.gif?inline";
import a2455 from "../../assets/pokemon/gen2/totodile/shiny_walk_8fps.gif?inline";
import a2456 from "../../assets/pokemon/gen4/toxicroak/default_idle_8fps.gif?inline";
import a2457 from "../../assets/pokemon/gen4/toxicroak/default_walk_8fps.gif?inline";
import a2458 from "../../assets/pokemon/gen4/toxicroak/shiny_idle_8fps.gif?inline";
import a2459 from "../../assets/pokemon/gen4/toxicroak/shiny_walk_8fps.gif?inline";
import a2460 from "../../assets/pokemon/gen3/trapinch/default_idle_8fps.gif?inline";
import a2461 from "../../assets/pokemon/gen3/trapinch/default_walk_8fps.gif?inline";
import a2462 from "../../assets/pokemon/gen3/trapinch/shiny_idle_8fps.gif?inline";
import a2463 from "../../assets/pokemon/gen3/trapinch/shiny_walk_8fps.gif?inline";
import a2464 from "../../assets/pokemon/gen3/treecko/default_idle_8fps.gif?inline";
import a2465 from "../../assets/pokemon/gen3/treecko/default_walk_8fps.gif?inline";
import a2466 from "../../assets/pokemon/gen3/treecko/shiny_idle_8fps.gif?inline";
import a2467 from "../../assets/pokemon/gen3/treecko/shiny_walk_8fps.gif?inline";
import a2468 from "../../assets/pokemon/gen3/tropius/default_idle_8fps.gif?inline";
import a2469 from "../../assets/pokemon/gen3/tropius/default_walk_8fps.gif?inline";
import a2470 from "../../assets/pokemon/gen3/tropius/shiny_idle_8fps.gif?inline";
import a2471 from "../../assets/pokemon/gen3/tropius/shiny_walk_8fps.gif?inline";
import a2472 from "../../assets/pokemon/gen4/turtwig/default_idle_8fps.gif?inline";
import a2473 from "../../assets/pokemon/gen4/turtwig/default_walk_8fps.gif?inline";
import a2474 from "../../assets/pokemon/gen4/turtwig/shiny_idle_8fps.gif?inline";
import a2475 from "../../assets/pokemon/gen4/turtwig/shiny_walk_8fps.gif?inline";
import a2476 from "../../assets/pokemon/gen5/tympole/default_idle_8fps.gif?inline";
import a2477 from "../../assets/pokemon/gen5/tympole/default_walk_8fps.gif?inline";
import a2478 from "../../assets/pokemon/gen2/typhlosion/default_idle_8fps.gif?inline";
import a2479 from "../../assets/pokemon/gen2/typhlosion/default_walk_8fps.gif?inline";
import a2480 from "../../assets/pokemon/gen2/typhlosion/shiny_idle_8fps.gif?inline";
import a2481 from "../../assets/pokemon/gen2/typhlosion/shiny_walk_8fps.gif?inline";
import a2482 from "../../assets/pokemon/gen2/tyranitar/default_idle_8fps.gif?inline";
import a2483 from "../../assets/pokemon/gen2/tyranitar/default_walk_8fps.gif?inline";
import a2484 from "../../assets/pokemon/gen2/tyranitar/shiny_idle_8fps.gif?inline";
import a2485 from "../../assets/pokemon/gen2/tyranitar/shiny_walk_8fps.gif?inline";
import a2486 from "../../assets/pokemon/gen2/tyrogue/default_idle_8fps.gif?inline";
import a2487 from "../../assets/pokemon/gen2/tyrogue/default_walk_8fps.gif?inline";
import a2488 from "../../assets/pokemon/gen2/tyrogue/shiny_idle_8fps.gif?inline";
import a2489 from "../../assets/pokemon/gen2/tyrogue/shiny_walk_8fps.gif?inline";
import a2490 from "../../assets/pokemon/gen2/umbreon/default_idle_8fps.gif?inline";
import a2491 from "../../assets/pokemon/gen2/umbreon/default_walk_8fps.gif?inline";
import a2492 from "../../assets/pokemon/gen2/umbreon/shiny_idle_8fps.gif?inline";
import a2493 from "../../assets/pokemon/gen2/umbreon/shiny_walk_8fps.gif?inline";
import a2494 from "../../assets/pokemon/gen2/unown_a/default_idle_8fps.gif?inline";
import a2495 from "../../assets/pokemon/gen2/unown_a/default_walk_8fps.gif?inline";
import a2496 from "../../assets/pokemon/gen2/unown_a/shiny_idle_8fps.gif?inline";
import a2497 from "../../assets/pokemon/gen2/unown_a/shiny_walk_8fps.gif?inline";
import a2498 from "../../assets/pokemon/gen2/unown_b/default_idle_8fps.gif?inline";
import a2499 from "../../assets/pokemon/gen2/unown_b/default_walk_8fps.gif?inline";
import a2500 from "../../assets/pokemon/gen2/unown_b/shiny_idle_8fps.gif?inline";
import a2501 from "../../assets/pokemon/gen2/unown_b/shiny_walk_8fps.gif?inline";
import a2502 from "../../assets/pokemon/gen2/unown_c/default_idle_8fps.gif?inline";
import a2503 from "../../assets/pokemon/gen2/unown_c/default_walk_8fps.gif?inline";
import a2504 from "../../assets/pokemon/gen2/unown_c/shiny_idle_8fps.gif?inline";
import a2505 from "../../assets/pokemon/gen2/unown_c/shiny_walk_8fps.gif?inline";
import a2506 from "../../assets/pokemon/gen2/unown_d/default_idle_8fps.gif?inline";
import a2507 from "../../assets/pokemon/gen2/unown_d/default_walk_8fps.gif?inline";
import a2508 from "../../assets/pokemon/gen2/unown_d/shiny_idle_8fps.gif?inline";
import a2509 from "../../assets/pokemon/gen2/unown_d/shiny_walk_8fps.gif?inline";
import a2510 from "../../assets/pokemon/gen2/unown_e/default_idle_8fps.gif?inline";
import a2511 from "../../assets/pokemon/gen2/unown_e/default_walk_8fps.gif?inline";
import a2512 from "../../assets/pokemon/gen2/unown_e/shiny_idle_8fps.gif?inline";
import a2513 from "../../assets/pokemon/gen2/unown_e/shiny_walk_8fps.gif?inline";
import a2514 from "../../assets/pokemon/gen2/unown_exclamation/default_idle_8fps.gif?inline";
import a2515 from "../../assets/pokemon/gen2/unown_exclamation/default_walk_8fps.gif?inline";
import a2516 from "../../assets/pokemon/gen2/unown_exclamation/shiny_idle_8fps.gif?inline";
import a2517 from "../../assets/pokemon/gen2/unown_exclamation/shiny_walk_8fps.gif?inline";
import a2518 from "../../assets/pokemon/gen2/unown_f/default_idle_8fps.gif?inline";
import a2519 from "../../assets/pokemon/gen2/unown_f/default_walk_8fps.gif?inline";
import a2520 from "../../assets/pokemon/gen2/unown_f/shiny_idle_8fps.gif?inline";
import a2521 from "../../assets/pokemon/gen2/unown_f/shiny_walk_8fps.gif?inline";
import a2522 from "../../assets/pokemon/gen2/unown_g/default_idle_8fps.gif?inline";
import a2523 from "../../assets/pokemon/gen2/unown_g/default_walk_8fps.gif?inline";
import a2524 from "../../assets/pokemon/gen2/unown_g/shiny_idle_8fps.gif?inline";
import a2525 from "../../assets/pokemon/gen2/unown_g/shiny_walk_8fps.gif?inline";
import a2526 from "../../assets/pokemon/gen2/unown_h/default_idle_8fps.gif?inline";
import a2527 from "../../assets/pokemon/gen2/unown_h/default_walk_8fps.gif?inline";
import a2528 from "../../assets/pokemon/gen2/unown_h/shiny_idle_8fps.gif?inline";
import a2529 from "../../assets/pokemon/gen2/unown_h/shiny_walk_8fps.gif?inline";
import a2530 from "../../assets/pokemon/gen2/unown_i/default_idle_8fps.gif?inline";
import a2531 from "../../assets/pokemon/gen2/unown_i/default_walk_8fps.gif?inline";
import a2532 from "../../assets/pokemon/gen2/unown_i/shiny_idle_8fps.gif?inline";
import a2533 from "../../assets/pokemon/gen2/unown_i/shiny_walk_8fps.gif?inline";
import a2534 from "../../assets/pokemon/gen2/unown_j/default_idle_8fps.gif?inline";
import a2535 from "../../assets/pokemon/gen2/unown_j/default_walk_8fps.gif?inline";
import a2536 from "../../assets/pokemon/gen2/unown_j/shiny_idle_8fps.gif?inline";
import a2537 from "../../assets/pokemon/gen2/unown_j/shiny_walk_8fps.gif?inline";
import a2538 from "../../assets/pokemon/gen2/unown_k/default_idle_8fps.gif?inline";
import a2539 from "../../assets/pokemon/gen2/unown_k/default_walk_8fps.gif?inline";
import a2540 from "../../assets/pokemon/gen2/unown_k/shiny_idle_8fps.gif?inline";
import a2541 from "../../assets/pokemon/gen2/unown_k/shiny_walk_8fps.gif?inline";
import a2542 from "../../assets/pokemon/gen2/unown_l/default_idle_8fps.gif?inline";
import a2543 from "../../assets/pokemon/gen2/unown_l/default_walk_8fps.gif?inline";
import a2544 from "../../assets/pokemon/gen2/unown_l/shiny_idle_8fps.gif?inline";
import a2545 from "../../assets/pokemon/gen2/unown_l/shiny_walk_8fps.gif?inline";
import a2546 from "../../assets/pokemon/gen2/unown_m/default_idle_8fps.gif?inline";
import a2547 from "../../assets/pokemon/gen2/unown_m/default_walk_8fps.gif?inline";
import a2548 from "../../assets/pokemon/gen2/unown_m/shiny_idle_8fps.gif?inline";
import a2549 from "../../assets/pokemon/gen2/unown_m/shiny_walk_8fps.gif?inline";
import a2550 from "../../assets/pokemon/gen2/unown_n/default_idle_8fps.gif?inline";
import a2551 from "../../assets/pokemon/gen2/unown_n/default_walk_8fps.gif?inline";
import a2552 from "../../assets/pokemon/gen2/unown_n/shiny_idle_8fps.gif?inline";
import a2553 from "../../assets/pokemon/gen2/unown_n/shiny_walk_8fps.gif?inline";
import a2554 from "../../assets/pokemon/gen2/unown_o/default_idle_8fps.gif?inline";
import a2555 from "../../assets/pokemon/gen2/unown_o/default_walk_8fps.gif?inline";
import a2556 from "../../assets/pokemon/gen2/unown_o/shiny_idle_8fps.gif?inline";
import a2557 from "../../assets/pokemon/gen2/unown_o/shiny_walk_8fps.gif?inline";
import a2558 from "../../assets/pokemon/gen2/unown_p/default_idle_8fps.gif?inline";
import a2559 from "../../assets/pokemon/gen2/unown_p/default_walk_8fps.gif?inline";
import a2560 from "../../assets/pokemon/gen2/unown_p/shiny_idle_8fps.gif?inline";
import a2561 from "../../assets/pokemon/gen2/unown_p/shiny_walk_8fps.gif?inline";
import a2562 from "../../assets/pokemon/gen2/unown_q/default_idle_8fps.gif?inline";
import a2563 from "../../assets/pokemon/gen2/unown_q/default_walk_8fps.gif?inline";
import a2564 from "../../assets/pokemon/gen2/unown_q/shiny_idle_8fps.gif?inline";
import a2565 from "../../assets/pokemon/gen2/unown_q/shiny_walk_8fps.gif?inline";
import a2566 from "../../assets/pokemon/gen2/unown_question/default_idle_8fps.gif?inline";
import a2567 from "../../assets/pokemon/gen2/unown_question/default_walk_8fps.gif?inline";
import a2568 from "../../assets/pokemon/gen2/unown_question/shiny_idle_8fps.gif?inline";
import a2569 from "../../assets/pokemon/gen2/unown_question/shiny_walk_8fps.gif?inline";
import a2570 from "../../assets/pokemon/gen2/unown_r/default_idle_8fps.gif?inline";
import a2571 from "../../assets/pokemon/gen2/unown_r/default_walk_8fps.gif?inline";
import a2572 from "../../assets/pokemon/gen2/unown_r/shiny_idle_8fps.gif?inline";
import a2573 from "../../assets/pokemon/gen2/unown_r/shiny_walk_8fps.gif?inline";
import a2574 from "../../assets/pokemon/gen2/unown_s/default_idle_8fps.gif?inline";
import a2575 from "../../assets/pokemon/gen2/unown_s/default_walk_8fps.gif?inline";
import a2576 from "../../assets/pokemon/gen2/unown_s/shiny_idle_8fps.gif?inline";
import a2577 from "../../assets/pokemon/gen2/unown_s/shiny_walk_8fps.gif?inline";
import a2578 from "../../assets/pokemon/gen2/unown_t/default_idle_8fps.gif?inline";
import a2579 from "../../assets/pokemon/gen2/unown_t/default_walk_8fps.gif?inline";
import a2580 from "../../assets/pokemon/gen2/unown_t/shiny_idle_8fps.gif?inline";
import a2581 from "../../assets/pokemon/gen2/unown_t/shiny_walk_8fps.gif?inline";
import a2582 from "../../assets/pokemon/gen2/unown_u/default_idle_8fps.gif?inline";
import a2583 from "../../assets/pokemon/gen2/unown_u/default_walk_8fps.gif?inline";
import a2584 from "../../assets/pokemon/gen2/unown_u/shiny_idle_8fps.gif?inline";
import a2585 from "../../assets/pokemon/gen2/unown_u/shiny_walk_8fps.gif?inline";
import a2586 from "../../assets/pokemon/gen2/unown_v/default_idle_8fps.gif?inline";
import a2587 from "../../assets/pokemon/gen2/unown_v/default_walk_8fps.gif?inline";
import a2588 from "../../assets/pokemon/gen2/unown_v/shiny_idle_8fps.gif?inline";
import a2589 from "../../assets/pokemon/gen2/unown_v/shiny_walk_8fps.gif?inline";
import a2590 from "../../assets/pokemon/gen2/unown_w/default_idle_8fps.gif?inline";
import a2591 from "../../assets/pokemon/gen2/unown_w/default_walk_8fps.gif?inline";
import a2592 from "../../assets/pokemon/gen2/unown_w/shiny_idle_8fps.gif?inline";
import a2593 from "../../assets/pokemon/gen2/unown_w/shiny_walk_8fps.gif?inline";
import a2594 from "../../assets/pokemon/gen2/unown_x/default_idle_8fps.gif?inline";
import a2595 from "../../assets/pokemon/gen2/unown_x/default_walk_8fps.gif?inline";
import a2596 from "../../assets/pokemon/gen2/unown_x/shiny_idle_8fps.gif?inline";
import a2597 from "../../assets/pokemon/gen2/unown_x/shiny_walk_8fps.gif?inline";
import a2598 from "../../assets/pokemon/gen2/unown_y/default_idle_8fps.gif?inline";
import a2599 from "../../assets/pokemon/gen2/unown_y/default_walk_8fps.gif?inline";
import a2600 from "../../assets/pokemon/gen2/unown_y/shiny_idle_8fps.gif?inline";
import a2601 from "../../assets/pokemon/gen2/unown_y/shiny_walk_8fps.gif?inline";
import a2602 from "../../assets/pokemon/gen2/unown_z/default_idle_8fps.gif?inline";
import a2603 from "../../assets/pokemon/gen2/unown_z/default_walk_8fps.gif?inline";
import a2604 from "../../assets/pokemon/gen2/unown_z/shiny_idle_8fps.gif?inline";
import a2605 from "../../assets/pokemon/gen2/unown_z/shiny_walk_8fps.gif?inline";
import a2606 from "../../assets/pokemon/gen2/ursaring/default_idle_8fps.gif?inline";
import a2607 from "../../assets/pokemon/gen2/ursaring/default_walk_8fps.gif?inline";
import a2608 from "../../assets/pokemon/gen2/ursaring/shiny_idle_8fps.gif?inline";
import a2609 from "../../assets/pokemon/gen2/ursaring/shiny_walk_8fps.gif?inline";
import a2610 from "../../assets/pokemon/gen4/uxie/default_idle_8fps.gif?inline";
import a2611 from "../../assets/pokemon/gen4/uxie/default_walk_8fps.gif?inline";
import a2612 from "../../assets/pokemon/gen4/uxie/shiny_idle_8fps.gif?inline";
import a2613 from "../../assets/pokemon/gen4/uxie/shiny_walk_8fps.gif?inline";
import a2614 from "../../assets/pokemon/gen5/vanillish/default_idle_8fps.gif?inline";
import a2615 from "../../assets/pokemon/gen5/vanillish/default_walk_8fps.gif?inline";
import a2616 from "../../assets/pokemon/gen1/vaporeon/default_idle_8fps.gif?inline";
import a2617 from "../../assets/pokemon/gen1/vaporeon/default_walk_8fps.gif?inline";
import a2618 from "../../assets/pokemon/gen1/vaporeon/shiny_idle_8fps.gif?inline";
import a2619 from "../../assets/pokemon/gen1/vaporeon/shiny_walk_8fps.gif?inline";
import a2620 from "../../assets/pokemon/gen1/venomoth/default_idle_8fps.gif?inline";
import a2621 from "../../assets/pokemon/gen1/venomoth/default_walk_8fps.gif?inline";
import a2622 from "../../assets/pokemon/gen1/venomoth/shiny_idle_8fps.gif?inline";
import a2623 from "../../assets/pokemon/gen1/venomoth/shiny_walk_8fps.gif?inline";
import a2624 from "../../assets/pokemon/gen1/venonat/default_idle_8fps.gif?inline";
import a2625 from "../../assets/pokemon/gen1/venonat/default_walk_8fps.gif?inline";
import a2626 from "../../assets/pokemon/gen1/venonat/shiny_idle_8fps.gif?inline";
import a2627 from "../../assets/pokemon/gen1/venonat/shiny_walk_8fps.gif?inline";
import a2628 from "../../assets/pokemon/gen1/venusaur/default_idle_8fps.gif?inline";
import a2629 from "../../assets/pokemon/gen1/venusaur/default_walk_8fps.gif?inline";
import a2630 from "../../assets/pokemon/gen1/venusaur/shiny_idle_8fps.gif?inline";
import a2631 from "../../assets/pokemon/gen1/venusaur/shiny_walk_8fps.gif?inline";
import a2632 from "../../assets/pokemon/gen1/venusaur_female/default_idle_8fps.gif?inline";
import a2633 from "../../assets/pokemon/gen1/venusaur_female/default_walk_8fps.gif?inline";
import a2634 from "../../assets/pokemon/gen1/venusaur_female/shiny_idle_8fps.gif?inline";
import a2635 from "../../assets/pokemon/gen1/venusaur_female/shiny_walk_8fps.gif?inline";
import a2636 from "../../assets/pokemon/gen4/vespiquen/default_idle_8fps.gif?inline";
import a2637 from "../../assets/pokemon/gen4/vespiquen/default_walk_8fps.gif?inline";
import a2638 from "../../assets/pokemon/gen4/vespiquen/shiny_idle_8fps.gif?inline";
import a2639 from "../../assets/pokemon/gen4/vespiquen/shiny_walk_8fps.gif?inline";
import a2640 from "../../assets/pokemon/gen3/vibrava/default_idle_8fps.gif?inline";
import a2641 from "../../assets/pokemon/gen3/vibrava/default_walk_8fps.gif?inline";
import a2642 from "../../assets/pokemon/gen3/vibrava/shiny_idle_8fps.gif?inline";
import a2643 from "../../assets/pokemon/gen3/vibrava/shiny_walk_8fps.gif?inline";
import a2644 from "../../assets/pokemon/gen5/victini/default_idle_8fps.gif?inline";
import a2645 from "../../assets/pokemon/gen5/victini/default_walk_8fps.gif?inline";
import a2646 from "../../assets/pokemon/gen1/victreebel/default_idle_8fps.gif?inline";
import a2647 from "../../assets/pokemon/gen1/victreebel/default_walk_8fps.gif?inline";
import a2648 from "../../assets/pokemon/gen1/victreebel/shiny_idle_8fps.gif?inline";
import a2649 from "../../assets/pokemon/gen1/victreebel/shiny_walk_8fps.gif?inline";
import a2650 from "../../assets/pokemon/gen3/vigoroth/default_idle_8fps.gif?inline";
import a2651 from "../../assets/pokemon/gen3/vigoroth/default_walk_8fps.gif?inline";
import a2652 from "../../assets/pokemon/gen3/vigoroth/shiny_idle_8fps.gif?inline";
import a2653 from "../../assets/pokemon/gen3/vigoroth/shiny_walk_8fps.gif?inline";
import a2654 from "../../assets/pokemon/gen1/vileplume/default_idle_8fps.gif?inline";
import a2655 from "../../assets/pokemon/gen1/vileplume/default_walk_8fps.gif?inline";
import a2656 from "../../assets/pokemon/gen1/vileplume/shiny_idle_8fps.gif?inline";
import a2657 from "../../assets/pokemon/gen1/vileplume/shiny_walk_8fps.gif?inline";
import a2658 from "../../assets/pokemon/gen5/virizion/default_idle_8fps.gif?inline";
import a2659 from "../../assets/pokemon/gen5/virizion/default_walk_8fps.gif?inline";
import a2660 from "../../assets/pokemon/gen3/volbeat/default_idle_8fps.gif?inline";
import a2661 from "../../assets/pokemon/gen3/volbeat/default_walk_8fps.gif?inline";
import a2662 from "../../assets/pokemon/gen3/volbeat/shiny_idle_8fps.gif?inline";
import a2663 from "../../assets/pokemon/gen3/volbeat/shiny_walk_8fps.gif?inline";
import a2664 from "../../assets/pokemon/gen1/voltorb/default_idle_8fps.gif?inline";
import a2665 from "../../assets/pokemon/gen1/voltorb/default_walk_8fps.gif?inline";
import a2666 from "../../assets/pokemon/gen1/voltorb/shiny_idle_8fps.gif?inline";
import a2667 from "../../assets/pokemon/gen1/voltorb/shiny_walk_8fps.gif?inline";
import a2668 from "../../assets/pokemon/gen1/vulpix/default_idle_8fps.gif?inline";
import a2669 from "../../assets/pokemon/gen1/vulpix/default_walk_8fps.gif?inline";
import a2670 from "../../assets/pokemon/gen1/vulpix/shiny_idle_8fps.gif?inline";
import a2671 from "../../assets/pokemon/gen1/vulpix/shiny_walk_8fps.gif?inline";
import a2672 from "../../assets/pokemon/gen3/wailmer/default_idle_8fps.gif?inline";
import a2673 from "../../assets/pokemon/gen3/wailmer/default_walk_8fps.gif?inline";
import a2674 from "../../assets/pokemon/gen3/wailmer/shiny_idle_8fps.gif?inline";
import a2675 from "../../assets/pokemon/gen3/wailmer/shiny_walk_8fps.gif?inline";
import a2676 from "../../assets/pokemon/gen3/wailord/default_idle_8fps.gif?inline";
import a2677 from "../../assets/pokemon/gen3/wailord/default_walk_8fps.gif?inline";
import a2678 from "../../assets/pokemon/gen3/wailord/shiny_idle_8fps.gif?inline";
import a2679 from "../../assets/pokemon/gen3/wailord/shiny_walk_8fps.gif?inline";
import a2680 from "../../assets/pokemon/gen3/walrein/default_idle_8fps.gif?inline";
import a2681 from "../../assets/pokemon/gen3/walrein/default_walk_8fps.gif?inline";
import a2682 from "../../assets/pokemon/gen3/walrein/shiny_idle_8fps.gif?inline";
import a2683 from "../../assets/pokemon/gen3/walrein/shiny_walk_8fps.gif?inline";
import a2684 from "../../assets/pokemon/gen1/wartortle/default_idle_8fps.gif?inline";
import a2685 from "../../assets/pokemon/gen1/wartortle/default_walk_8fps.gif?inline";
import a2686 from "../../assets/pokemon/gen1/wartortle/shiny_idle_8fps.gif?inline";
import a2687 from "../../assets/pokemon/gen1/wartortle/shiny_walk_8fps.gif?inline";
import a2688 from "../../assets/pokemon/gen5/watchog/default_idle_8fps.gif?inline";
import a2689 from "../../assets/pokemon/gen5/watchog/default_walk_8fps.gif?inline";
import a2690 from "../../assets/pokemon/gen4/weavile/default_idle_8fps.gif?inline";
import a2691 from "../../assets/pokemon/gen4/weavile/default_walk_8fps.gif?inline";
import a2692 from "../../assets/pokemon/gen4/weavile/default_walk_left_8fps.gif?inline";
import a2693 from "../../assets/pokemon/gen4/weavile/shiny_idle_8fps.gif?inline";
import a2694 from "../../assets/pokemon/gen4/weavile/shiny_walk_8fps.gif?inline";
import a2695 from "../../assets/pokemon/gen4/weavile/shiny_walk_left_8fps.gif?inline";
import a2696 from "../../assets/pokemon/gen1/weedle/default_idle_8fps.gif?inline";
import a2697 from "../../assets/pokemon/gen1/weedle/default_walk_8fps.gif?inline";
import a2698 from "../../assets/pokemon/gen1/weedle/shiny_idle_8fps.gif?inline";
import a2699 from "../../assets/pokemon/gen1/weedle/shiny_walk_8fps.gif?inline";
import a2700 from "../../assets/pokemon/gen1/weepinbell/default_idle_8fps.gif?inline";
import a2701 from "../../assets/pokemon/gen1/weepinbell/default_walk_8fps.gif?inline";
import a2702 from "../../assets/pokemon/gen1/weepinbell/shiny_idle_8fps.gif?inline";
import a2703 from "../../assets/pokemon/gen1/weepinbell/shiny_walk_8fps.gif?inline";
import a2704 from "../../assets/pokemon/gen1/weezing/default_idle_8fps.gif?inline";
import a2705 from "../../assets/pokemon/gen1/weezing/default_walk_8fps.gif?inline";
import a2706 from "../../assets/pokemon/gen1/weezing/shiny_idle_8fps.gif?inline";
import a2707 from "../../assets/pokemon/gen1/weezing/shiny_walk_8fps.gif?inline";
import a2708 from "../../assets/pokemon/gen3/whiscash/default_idle_8fps.gif?inline";
import a2709 from "../../assets/pokemon/gen3/whiscash/default_walk_8fps.gif?inline";
import a2710 from "../../assets/pokemon/gen3/whiscash/shiny_idle_8fps.gif?inline";
import a2711 from "../../assets/pokemon/gen3/whiscash/shiny_walk_8fps.gif?inline";
import a2712 from "../../assets/pokemon/gen3/whismur/default_idle_8fps.gif?inline";
import a2713 from "../../assets/pokemon/gen3/whismur/default_walk_8fps.gif?inline";
import a2714 from "../../assets/pokemon/gen3/whismur/shiny_idle_8fps.gif?inline";
import a2715 from "../../assets/pokemon/gen3/whismur/shiny_walk_8fps.gif?inline";
import a2716 from "../../assets/pokemon/gen1/wigglytuff/default_idle_8fps.gif?inline";
import a2717 from "../../assets/pokemon/gen1/wigglytuff/default_walk_8fps.gif?inline";
import a2718 from "../../assets/pokemon/gen1/wigglytuff/shiny_idle_8fps.gif?inline";
import a2719 from "../../assets/pokemon/gen1/wigglytuff/shiny_walk_8fps.gif?inline";
import a2720 from "../../assets/pokemon/gen3/wingull/default_idle_8fps.gif?inline";
import a2721 from "../../assets/pokemon/gen3/wingull/default_walk_8fps.gif?inline";
import a2722 from "../../assets/pokemon/gen3/wingull/shiny_idle_8fps.gif?inline";
import a2723 from "../../assets/pokemon/gen3/wingull/shiny_walk_8fps.gif?inline";
import a2724 from "../../assets/pokemon/gen2/wobbuffet_female/default_idle_8fps.gif?inline";
import a2725 from "../../assets/pokemon/gen2/wobbuffet_female/default_walk_8fps.gif?inline";
import a2726 from "../../assets/pokemon/gen2/wobbuffet_female/shiny_idle_8fps.gif?inline";
import a2727 from "../../assets/pokemon/gen2/wobbuffet_female/shiny_walk_8fps.gif?inline";
import a2728 from "../../assets/pokemon/gen2/wobbuffet_male/default_idle_8fps.gif?inline";
import a2729 from "../../assets/pokemon/gen2/wobbuffet_male/default_walk_8fps.gif?inline";
import a2730 from "../../assets/pokemon/gen2/wobbuffet_male/shiny_idle_8fps.gif?inline";
import a2731 from "../../assets/pokemon/gen2/wobbuffet_male/shiny_walk_8fps.gif?inline";
import a2732 from "../../assets/pokemon/gen5/woobat/default_idle_8fps.gif?inline";
import a2733 from "../../assets/pokemon/gen5/woobat/default_walk_8fps.gif?inline";
import a2734 from "../../assets/pokemon/gen2/wooper/default_idle_8fps.gif?inline";
import a2735 from "../../assets/pokemon/gen2/wooper/default_walk_8fps.gif?inline";
import a2736 from "../../assets/pokemon/gen2/wooper/shiny_idle_8fps.gif?inline";
import a2737 from "../../assets/pokemon/gen2/wooper/shiny_walk_8fps.gif?inline";
import a2738 from "../../assets/pokemon/gen4/wormadam_plant/default_idle_8fps.gif?inline";
import a2739 from "../../assets/pokemon/gen4/wormadam_plant/default_walk_8fps.gif?inline";
import a2740 from "../../assets/pokemon/gen4/wormadam_plant/shiny_idle_8fps.gif?inline";
import a2741 from "../../assets/pokemon/gen4/wormadam_plant/shiny_walk_8fps.gif?inline";
import a2742 from "../../assets/pokemon/gen4/wormadam_sandy/default_idle_8fps.gif?inline";
import a2743 from "../../assets/pokemon/gen4/wormadam_sandy/default_walk_8fps.gif?inline";
import a2744 from "../../assets/pokemon/gen4/wormadam_sandy/shiny_idle_8fps.gif?inline";
import a2745 from "../../assets/pokemon/gen4/wormadam_sandy/shiny_walk_8fps.gif?inline";
import a2746 from "../../assets/pokemon/gen4/wormadam_trash/default_idle_8fps.gif?inline";
import a2747 from "../../assets/pokemon/gen4/wormadam_trash/default_walk_8fps.gif?inline";
import a2748 from "../../assets/pokemon/gen4/wormadam_trash/shiny_idle_8fps.gif?inline";
import a2749 from "../../assets/pokemon/gen4/wormadam_trash/shiny_walk_8fps.gif?inline";
import a2750 from "../../assets/pokemon/gen3/wurmple/default_idle_8fps.gif?inline";
import a2751 from "../../assets/pokemon/gen3/wurmple/default_walk_8fps.gif?inline";
import a2752 from "../../assets/pokemon/gen3/wurmple/shiny_idle_8fps.gif?inline";
import a2753 from "../../assets/pokemon/gen3/wurmple/shiny_walk_8fps.gif?inline";
import a2754 from "../../assets/pokemon/gen3/wynaut/default_idle_8fps.gif?inline";
import a2755 from "../../assets/pokemon/gen3/wynaut/default_walk_8fps.gif?inline";
import a2756 from "../../assets/pokemon/gen3/wynaut/shiny_idle_8fps.gif?inline";
import a2757 from "../../assets/pokemon/gen3/wynaut/shiny_walk_8fps.gif?inline";
import a2758 from "../../assets/pokemon/gen2/xatu/default_idle_8fps.gif?inline";
import a2759 from "../../assets/pokemon/gen2/xatu/default_walk_8fps.gif?inline";
import a2760 from "../../assets/pokemon/gen2/xatu/shiny_idle_8fps.gif?inline";
import a2761 from "../../assets/pokemon/gen2/xatu/shiny_walk_8fps.gif?inline";
import a2762 from "../../assets/pokemon/gen2/yanma/default_idle_8fps.gif?inline";
import a2763 from "../../assets/pokemon/gen2/yanma/default_walk_8fps.gif?inline";
import a2764 from "../../assets/pokemon/gen2/yanma/shiny_idle_8fps.gif?inline";
import a2765 from "../../assets/pokemon/gen2/yanma/shiny_walk_8fps.gif?inline";
import a2766 from "../../assets/pokemon/gen4/yanmega/default_idle_8fps.gif?inline";
import a2767 from "../../assets/pokemon/gen4/yanmega/default_walk_8fps.gif?inline";
import a2768 from "../../assets/pokemon/gen4/yanmega/shiny_idle_8fps.gif?inline";
import a2769 from "../../assets/pokemon/gen4/yanmega/shiny_walk_8fps.gif?inline";
import a2770 from "../../assets/pokemon/gen3/zangoose/default_idle_8fps.gif?inline";
import a2771 from "../../assets/pokemon/gen3/zangoose/default_walk_8fps.gif?inline";
import a2772 from "../../assets/pokemon/gen3/zangoose/shiny_idle_8fps.gif?inline";
import a2773 from "../../assets/pokemon/gen3/zangoose/shiny_walk_8fps.gif?inline";
import a2774 from "../../assets/pokemon/gen1/zapdos/default_idle_8fps.gif?inline";
import a2775 from "../../assets/pokemon/gen1/zapdos/default_walk_8fps.gif?inline";
import a2776 from "../../assets/pokemon/gen1/zapdos/shiny_idle_8fps.gif?inline";
import a2777 from "../../assets/pokemon/gen1/zapdos/shiny_walk_8fps.gif?inline";
import a2778 from "../../assets/pokemon/gen5/zebstrika/default_idle_8fps.gif?inline";
import a2779 from "../../assets/pokemon/gen5/zebstrika/default_walk_8fps.gif?inline";
import a2780 from "../../assets/pokemon/gen3/zigzagoon/default_idle_8fps.gif?inline";
import a2781 from "../../assets/pokemon/gen3/zigzagoon/default_walk_8fps.gif?inline";
import a2782 from "../../assets/pokemon/gen3/zigzagoon/shiny_idle_8fps.gif?inline";
import a2783 from "../../assets/pokemon/gen3/zigzagoon/shiny_walk_8fps.gif?inline";
import a2784 from "../../assets/pokemon/gen5/zorua/default_idle_8fps.gif?inline";
import a2785 from "../../assets/pokemon/gen5/zorua/default_walk_8fps.gif?inline";
import a2786 from "../../assets/pokemon/gen1/zubat/default_idle_8fps.gif?inline";
import a2787 from "../../assets/pokemon/gen1/zubat/default_walk_8fps.gif?inline";
import a2788 from "../../assets/pokemon/gen1/zubat/shiny_idle_8fps.gif?inline";
import a2789 from "../../assets/pokemon/gen1/zubat/shiny_walk_8fps.gif?inline";
export const catalog: Species[] = [
{"id": "animals:chicken:brown", "name": "chicken", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a0, "run": a1, "swipe": a2, "walk": a3, "walk_fast": a4, "with_ball": a5}, idle: a0, walk: a3},
{"id": "animals:chicken:gray", "name": "chicken", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a6, "run": a7, "swipe": a8, "walk": a9, "walk_fast": a10, "with_ball": a11}, idle: a6, walk: a9},
{"id": "animals:chicken:white", "name": "chicken", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a12, "run": a13, "swipe": a14, "walk": a15, "walk_fast": a16, "with_ball": a17}, idle: a12, walk: a15},
{"id": "animals:clippy:black", "name": "clippy", "pack": "animals", "variant": "black", "generation": 0, frames: {"idle": a18, "run": a19, "swipe": a20, "walk": a21, "walk_fast": a22, "with_ball": a23}, idle: a18, walk: a21},
{"id": "animals:clippy:brown", "name": "clippy", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a24, "run": a25, "swipe": a26, "walk": a27, "walk_fast": a28, "with_ball": a29}, idle: a24, walk: a27},
{"id": "animals:clippy:green", "name": "clippy", "pack": "animals", "variant": "green", "generation": 0, frames: {"idle": a30, "run": a31, "swipe": a32, "walk": a33, "walk_fast": a34, "with_ball": a35}, idle: a30, walk: a33},
{"id": "animals:clippy:yellow", "name": "clippy", "pack": "animals", "variant": "yellow", "generation": 0, frames: {"idle": a36, "run": a37, "swipe": a38, "walk": a39, "walk_fast": a40, "with_ball": a41}, idle: a36, walk: a39},
{"id": "animals:cockatiel:brown", "name": "cockatiel", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a42, "run": a43, "swipe": a44, "walk": a45, "walk_fast": a46, "with_ball": a47}, idle: a42, walk: a45},
{"id": "animals:cockatiel:gray", "name": "cockatiel", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a48, "run": a49, "swipe": a50, "walk": a51, "walk_fast": a52, "with_ball": a53}, idle: a48, walk: a51},
{"id": "animals:cockatiel:piedpearl", "name": "cockatiel", "pack": "animals", "variant": "piedpearl", "generation": 0, frames: {"idle": a54, "run": a55, "swipe": a56, "walk": a57, "walk_fast": a58, "with_ball": a59}, idle: a54, walk: a57},
{"id": "animals:cockatiel:whiteface", "name": "cockatiel", "pack": "animals", "variant": "whiteface", "generation": 0, frames: {"idle": a60, "run": a61, "swipe": a62, "walk": a63, "walk_fast": a64, "with_ball": a65}, idle: a60, walk: a63},
{"id": "animals:crab:red", "name": "crab", "pack": "animals", "variant": "red", "generation": 0, frames: {"idle": a66, "run": a67, "swipe": a68, "walk": a69, "walk_fast": a70, "with_ball": a71}, idle: a66, walk: a69},
{"id": "animals:deno:green", "name": "deno", "pack": "animals", "variant": "green", "generation": 0, frames: {"idle": a72, "run": a73, "swipe": a74, "walk": a75, "walk_fast": a76, "with_ball": a77}, idle: a72, walk: a75},
{"id": "animals:dog:akita", "name": "dog", "pack": "animals", "variant": "akita", "generation": 0, frames: {"idle": a78, "lie": a79, "run": a80, "swipe": a81, "walk": a82, "walk_fast": a83, "with_ball": a84}, idle: a78, walk: a82},
{"id": "animals:dog:black", "name": "dog", "pack": "animals", "variant": "black", "generation": 0, frames: {"idle": a85, "lie": a86, "run": a87, "swipe": a88, "walk": a89, "walk_fast": a90, "with_ball": a91}, idle: a85, walk: a89},
{"id": "animals:dog:brown", "name": "dog", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a92, "lie": a93, "run": a94, "swipe": a95, "walk": a96, "walk_fast": a97, "with_ball": a98}, idle: a92, walk: a96},
{"id": "animals:dog:red", "name": "dog", "pack": "animals", "variant": "red", "generation": 0, frames: {"idle": a99, "lie": a100, "run": a101, "swipe": a102, "walk": a103, "walk_fast": a104, "with_ball": a105}, idle: a99, walk: a103},
{"id": "animals:dog:white", "name": "dog", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a106, "lie": a107, "run": a108, "swipe": a109, "walk": a110, "walk_fast": a111, "with_ball": a112}, idle: a106, walk: a110},
{"id": "animals:finley:blue", "name": "finley", "pack": "animals", "variant": "blue", "generation": 0, frames: {"idle": a113, "run": a114, "swipe": a115, "walk": a116, "walk_fast": a117, "with_ball": a118}, idle: a113, walk: a116},
{"id": "animals:fox:red", "name": "fox", "pack": "animals", "variant": "red", "generation": 0, frames: {"idle": a119, "lie": a120, "run": a121, "swipe": a122, "walk": a123, "walk_fast": a124, "with_ball": a125}, idle: a119, walk: a123},
{"id": "animals:fox:white", "name": "fox", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a126, "lie": a127, "run": a128, "swipe": a129, "walk": a130, "walk_fast": a131, "with_ball": a132}, idle: a126, walk: a130},
{"id": "animals:horse:black", "name": "horse", "pack": "animals", "variant": "black", "generation": 0, frames: {"idle": a133, "run": a134, "stand": a135, "swipe": a136, "walk": a137, "walk_fast": a138, "with_ball": a139}, idle: a133, walk: a137},
{"id": "animals:horse:brown", "name": "horse", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a140, "run": a141, "stand": a142, "swipe": a143, "walk": a144, "walk_fast": a145, "with_ball": a146}, idle: a140, walk: a144},
{"id": "animals:horse:magical", "name": "horse", "pack": "animals", "variant": "magical", "generation": 0, frames: {"idle": a147, "run": a148, "stand": a149, "swipe": a150, "walk": a151, "walk_fast": a152, "with_ball": a153}, idle: a147, walk: a151},
{"id": "animals:horse:warrior", "name": "horse", "pack": "animals", "variant": "warrior", "generation": 0, frames: {"idle": a154, "run": a155, "stand": a156, "swipe": a157, "walk": a158, "walk_fast": a159, "with_ball": a160}, idle: a154, walk: a158},
{"id": "animals:horse:white", "name": "horse", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a161, "run": a162, "stand": a163, "swipe": a164, "walk": a165, "walk_fast": a166, "with_ball": a167}, idle: a161, walk: a165},
{"id": "animals:mod:purple", "name": "mod", "pack": "animals", "variant": "purple", "generation": 0, frames: {"idle": a168, "run": a169, "swipe": a170, "walk": a171, "walk_fast": a172, "with_ball": a173}, idle: a168, walk: a171},
{"id": "animals:monkey:gray", "name": "monkey", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a174, "run": a175, "swipe": a176, "walk": a177, "with_ball": a178}, idle: a174, walk: a177},
{"id": "animals:morph:purple", "name": "morph", "pack": "animals", "variant": "purple", "generation": 0, frames: {"idle": a179, "run": a180, "swipe": a181, "walk": a182, "walk_fast": a183, "with_ball": a184}, idle: a179, walk: a182},
{"id": "animals:panda:black", "name": "panda", "pack": "animals", "variant": "black", "generation": 0, frames: {"idle": a185, "lie": a186, "run": a187, "swipe": a188, "walk": a189, "walk_fast": a190, "with_ball": a191}, idle: a185, walk: a189},
{"id": "animals:panda:brown", "name": "panda", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a192, "lie": a193, "run": a194, "swipe": a195, "walk": a196, "walk_fast": a197, "with_ball": a198}, idle: a192, walk: a196},
{"id": "animals:raccoon:gray", "name": "raccoon", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a199, "jimothy_idle": a200, "jimothy_lie": a201, "jimothy_run": a202, "jimothy_swipe": a203, "jimothy_walk": a204, "jimothy_walk_fast": a205, "jimothy_with_ball": a206, "lie": a207, "run": a208, "swipe": a209, "walk": a210, "walk_fast": a211, "with_ball": a212}, idle: a199, walk: a210},
{"id": "animals:rat:brown", "name": "rat", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a213, "run": a214, "swipe": a215, "walk": a216, "walk_fast": a217, "with_ball": a218}, idle: a213, walk: a216},
{"id": "animals:rat:gray", "name": "rat", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a219, "run": a220, "swipe": a221, "walk": a222, "walk_fast": a223, "with_ball": a224}, idle: a219, walk: a222},
{"id": "animals:rat:white", "name": "rat", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a225, "run": a226, "swipe": a227, "walk": a228, "walk_fast": a229, "with_ball": a230}, idle: a225, walk: a228},
{"id": "animals:rocky:gray", "name": "rocky", "pack": "animals", "variant": "gray", "generation": 0, frames: {"idle": a231, "run": a232, "swipe": a233, "walk": a234, "walk_fast": a235}, idle: a231, walk: a234},
{"id": "animals:rubber-duck:yellow", "name": "rubber-duck", "pack": "animals", "variant": "yellow", "generation": 0, frames: {"idle": a236, "run": a237, "swipe": a238, "walk": a239, "walk_fast": a240, "with_ball": a241}, idle: a236, walk: a239},
{"id": "animals:skeleton:blue", "name": "skeleton", "pack": "animals", "variant": "blue", "generation": 0, frames: {"idle": a242, "run": a243, "stand": a244, "swipe": a245, "walk": a246, "with_ball": a247}, idle: a242, walk: a246},
{"id": "animals:skeleton:brown", "name": "skeleton", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a248, "run": a249, "stand": a250, "swipe": a251, "walk": a252, "with_ball": a253}, idle: a248, walk: a252},
{"id": "animals:skeleton:green", "name": "skeleton", "pack": "animals", "variant": "green", "generation": 0, frames: {"idle": a254, "run": a255, "stand": a256, "swipe": a257, "walk": a258, "with_ball": a259}, idle: a254, walk: a258},
{"id": "animals:skeleton:orange", "name": "skeleton", "pack": "animals", "variant": "orange", "generation": 0, frames: {"idle": a260, "run": a261, "stand": a262, "swipe": a263, "walk": a264, "with_ball": a265}, idle: a260, walk: a264},
{"id": "animals:skeleton:pink", "name": "skeleton", "pack": "animals", "variant": "pink", "generation": 0, frames: {"idle": a266, "run": a267, "stand": a268, "swipe": a269, "walk": a270, "with_ball": a271}, idle: a266, walk: a270},
{"id": "animals:skeleton:purple", "name": "skeleton", "pack": "animals", "variant": "purple", "generation": 0, frames: {"idle": a272, "run": a273, "stand": a274, "swipe": a275, "walk": a276, "with_ball": a277}, idle: a272, walk: a276},
{"id": "animals:skeleton:red", "name": "skeleton", "pack": "animals", "variant": "red", "generation": 0, frames: {"idle": a278, "run": a279, "stand": a280, "swipe": a281, "walk": a282, "with_ball": a283}, idle: a278, walk: a282},
{"id": "animals:skeleton:warrior", "name": "skeleton", "pack": "animals", "variant": "warrior", "generation": 0, frames: {"idle": a284, "run": a285, "stand": a286, "swipe": a287, "walk": a288, "with_ball": a289}, idle: a284, walk: a288},
{"id": "animals:skeleton:white", "name": "skeleton", "pack": "animals", "variant": "white", "generation": 0, frames: {"idle": a290, "run": a291, "stand": a292, "swipe": a293, "walk": a294, "with_ball": a295}, idle: a290, walk: a294},
{"id": "animals:skeleton:yellow", "name": "skeleton", "pack": "animals", "variant": "yellow", "generation": 0, frames: {"idle": a296, "run": a297, "stand": a298, "swipe": a299, "walk": a300, "with_ball": a301}, idle: a296, walk: a300},
{"id": "animals:snail:brown", "name": "snail", "pack": "animals", "variant": "brown", "generation": 0, frames: {"idle": a302, "run": a303, "swipe": a304, "walk": a305, "walk_fast": a306, "with_ball": a307}, idle: a302, walk: a305},
{"id": "animals:snake:green", "name": "snake", "pack": "animals", "variant": "green", "generation": 0, frames: {"idle": a308, "run": a309, "swipe": a310, "walk": a311, "walk_fast": a312, "with_ball": a313}, idle: a308, walk: a311},
{"id": "animals:totoro:gray", "name": "totoro", "pack": "animals", "variant": "gray", "generation": 0, frames: {"fall_from_grab": a314, "idle": a315, "jump": a316, "land": a317, "lie": a318, "run": a319, "swipe": a320, "walk": a321, "wallclimb": a322, "wallgrab": a323, "with_ball": a324}, idle: a315, walk: a321},
{"id": "animals:turtle:green", "name": "turtle", "pack": "animals", "variant": "green", "generation": 0, frames: {"idle": a325, "lie": a326, "run": a327, "swipe": a328, "walk": a329, "walk_fast": a330, "with_ball": a331}, idle: a325, walk: a329},
{"id": "animals:turtle:orange", "name": "turtle", "pack": "animals", "variant": "orange", "generation": 0, frames: {"idle": a332, "lie": a333, "run": a334, "swipe": a335, "walk": a336, "walk_fast": a337, "with_ball": a338}, idle: a332, walk: a336},
{"id": "animals:zappy:yellow", "name": "zappy", "pack": "animals", "variant": "yellow", "generation": 0, frames: {"idle": a339, "run": a340, "swipe": a341, "walk": a342, "walk_fast": a343, "with_ball": a344}, idle: a339, walk: a342},
{"id": "pokemon:abomasnow:default", "dexId": 460, "name": "abomasnow", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a345, "walk": a346}, idle: a345, walk: a346},
{"id": "pokemon:abomasnow:shiny", "dexId": 460, "name": "abomasnow", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a347, "walk": a348}, idle: a347, walk: a348},
{"id": "pokemon:abra:default", "dexId": 63, "name": "abra", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a349, "walk": a350}, idle: a349, walk: a350},
{"id": "pokemon:abra:shiny", "dexId": 63, "name": "abra", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a351, "walk": a352}, idle: a351, walk: a352},
{"id": "pokemon:absol:default", "dexId": 359, "name": "absol", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a353, "walk": a354}, idle: a353, walk: a354},
{"id": "pokemon:absol:shiny", "dexId": 359, "name": "absol", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a355, "walk": a356}, idle: a355, walk: a356},
{"id": "pokemon:aerodactyl:default", "dexId": 142, "name": "aerodactyl", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a357, "walk": a358}, idle: a357, walk: a358},
{"id": "pokemon:aerodactyl:shiny", "dexId": 142, "name": "aerodactyl", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a359, "walk": a360}, idle: a359, walk: a360},
{"id": "pokemon:aggron:default", "dexId": 306, "name": "aggron", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a361, "walk": a362}, idle: a361, walk: a362},
{"id": "pokemon:aggron:shiny", "dexId": 306, "name": "aggron", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a363, "walk": a364}, idle: a363, walk: a364},
{"id": "pokemon:aipom:default", "dexId": 190, "name": "aipom", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a365, "walk": a366}, idle: a365, walk: a366},
{"id": "pokemon:aipom:shiny", "dexId": 190, "name": "aipom", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a367, "walk": a368}, idle: a367, walk: a368},
{"id": "pokemon:alakazam:default", "dexId": 65, "name": "alakazam", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a369, "walk": a370}, idle: a369, walk: a370},
{"id": "pokemon:alakazam:shiny", "dexId": 65, "name": "alakazam", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a371, "walk": a372}, idle: a371, walk: a372},
{"id": "pokemon:alomomola:default", "dexId": 594, "name": "alomomola", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a373, "walk": a374}, idle: a373, walk: a374},
{"id": "pokemon:altaria:default", "dexId": 334, "name": "altaria", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a375, "walk": a376}, idle: a375, walk: a376},
{"id": "pokemon:altaria:shiny", "dexId": 334, "name": "altaria", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a377, "walk": a378}, idle: a377, walk: a378},
{"id": "pokemon:ambipom:default", "dexId": 424, "name": "ambipom", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a379, "walk": a380, "walk_left": a381}, idle: a379, walk: a380},
{"id": "pokemon:ambipom:shiny", "dexId": 424, "name": "ambipom", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a382, "walk": a383, "walk_left": a384}, idle: a382, walk: a383},
{"id": "pokemon:ampharos:default", "dexId": 181, "name": "ampharos", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a385, "walk": a386}, idle: a385, walk: a386},
{"id": "pokemon:ampharos:shiny", "dexId": 181, "name": "ampharos", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a387, "walk": a388}, idle: a387, walk: a388},
{"id": "pokemon:anorith:default", "dexId": 347, "name": "anorith", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a389, "walk": a390}, idle: a389, walk: a390},
{"id": "pokemon:anorith:shiny", "dexId": 347, "name": "anorith", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a391, "walk": a392}, idle: a391, walk: a392},
{"id": "pokemon:arbok:default", "dexId": 24, "name": "arbok", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a393, "walk": a394}, idle: a393, walk: a394},
{"id": "pokemon:arbok:shiny", "dexId": 24, "name": "arbok", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a395, "walk": a396}, idle: a395, walk: a396},
{"id": "pokemon:arcanine:default", "dexId": 59, "name": "arcanine", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a397, "walk": a398}, idle: a397, walk: a398},
{"id": "pokemon:arcanine:shiny", "dexId": 59, "name": "arcanine", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a399, "walk": a400}, idle: a399, walk: a400},
{"id": "pokemon:arceus:default", "dexId": 493, "name": "arceus", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a401, "walk": a402}, idle: a401, walk: a402},
{"id": "pokemon:arceus:shiny", "dexId": 493, "name": "arceus", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a403, "walk": a404}, idle: a403, walk: a404},
{"id": "pokemon:arceus_bug:default", "dexId": 493, "name": "arceus_bug", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a405, "walk": a406}, idle: a405, walk: a406},
{"id": "pokemon:arceus_bug:shiny", "dexId": 493, "name": "arceus_bug", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a407, "walk": a408}, idle: a407, walk: a408},
{"id": "pokemon:arceus_dark:default", "dexId": 493, "name": "arceus_dark", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a409, "walk": a410}, idle: a409, walk: a410},
{"id": "pokemon:arceus_dark:shiny", "dexId": 493, "name": "arceus_dark", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a411, "walk": a412}, idle: a411, walk: a412},
{"id": "pokemon:arceus_dragon:default", "dexId": 493, "name": "arceus_dragon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a413, "walk": a414}, idle: a413, walk: a414},
{"id": "pokemon:arceus_dragon:shiny", "dexId": 493, "name": "arceus_dragon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a415, "walk": a416}, idle: a415, walk: a416},
{"id": "pokemon:arceus_electric:default", "dexId": 493, "name": "arceus_electric", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a417, "walk": a418}, idle: a417, walk: a418},
{"id": "pokemon:arceus_electric:shiny", "dexId": 493, "name": "arceus_electric", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a419, "walk": a420}, idle: a419, walk: a420},
{"id": "pokemon:arceus_fighting:default", "dexId": 493, "name": "arceus_fighting", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a421, "walk": a422}, idle: a421, walk: a422},
{"id": "pokemon:arceus_fighting:shiny", "dexId": 493, "name": "arceus_fighting", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a423, "walk": a424}, idle: a423, walk: a424},
{"id": "pokemon:arceus_fire:default", "dexId": 493, "name": "arceus_fire", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a425, "walk": a426}, idle: a425, walk: a426},
{"id": "pokemon:arceus_fire:shiny", "dexId": 493, "name": "arceus_fire", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a427, "walk": a428}, idle: a427, walk: a428},
{"id": "pokemon:arceus_flying:default", "dexId": 493, "name": "arceus_flying", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a429, "walk": a430}, idle: a429, walk: a430},
{"id": "pokemon:arceus_flying:shiny", "dexId": 493, "name": "arceus_flying", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a431, "walk": a432}, idle: a431, walk: a432},
{"id": "pokemon:arceus_ghost:default", "dexId": 493, "name": "arceus_ghost", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a433, "walk": a434}, idle: a433, walk: a434},
{"id": "pokemon:arceus_ghost:shiny", "dexId": 493, "name": "arceus_ghost", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a435, "walk": a436}, idle: a435, walk: a436},
{"id": "pokemon:arceus_grass:default", "dexId": 493, "name": "arceus_grass", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a437, "walk": a438}, idle: a437, walk: a438},
{"id": "pokemon:arceus_grass:shiny", "dexId": 493, "name": "arceus_grass", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a439, "walk": a440}, idle: a439, walk: a440},
{"id": "pokemon:arceus_ground:default", "dexId": 493, "name": "arceus_ground", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a441, "walk": a442}, idle: a441, walk: a442},
{"id": "pokemon:arceus_ground:shiny", "dexId": 493, "name": "arceus_ground", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a443, "walk": a444}, idle: a443, walk: a444},
{"id": "pokemon:arceus_ice:default", "dexId": 493, "name": "arceus_ice", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a445, "walk": a446}, idle: a445, walk: a446},
{"id": "pokemon:arceus_ice:shiny", "dexId": 493, "name": "arceus_ice", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a447, "walk": a448}, idle: a447, walk: a448},
{"id": "pokemon:arceus_poison:default", "dexId": 493, "name": "arceus_poison", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a449, "walk": a450}, idle: a449, walk: a450},
{"id": "pokemon:arceus_poison:shiny", "dexId": 493, "name": "arceus_poison", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a451, "walk": a452}, idle: a451, walk: a452},
{"id": "pokemon:arceus_psychic:default", "dexId": 493, "name": "arceus_psychic", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a453, "walk": a454}, idle: a453, walk: a454},
{"id": "pokemon:arceus_psychic:shiny", "dexId": 493, "name": "arceus_psychic", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a455, "walk": a456}, idle: a455, walk: a456},
{"id": "pokemon:arceus_rock:default", "dexId": 493, "name": "arceus_rock", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a457, "walk": a458}, idle: a457, walk: a458},
{"id": "pokemon:arceus_rock:shiny", "dexId": 493, "name": "arceus_rock", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a459, "walk": a460}, idle: a459, walk: a460},
{"id": "pokemon:arceus_steel:default", "dexId": 493, "name": "arceus_steel", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a461, "walk": a462}, idle: a461, walk: a462},
{"id": "pokemon:arceus_steel:shiny", "dexId": 493, "name": "arceus_steel", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a463, "walk": a464}, idle: a463, walk: a464},
{"id": "pokemon:arceus_water:default", "dexId": 493, "name": "arceus_water", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a465, "walk": a466}, idle: a465, walk: a466},
{"id": "pokemon:arceus_water:shiny", "dexId": 493, "name": "arceus_water", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a467, "walk": a468}, idle: a467, walk: a468},
{"id": "pokemon:ariados:default", "dexId": 168, "name": "ariados", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a469, "walk": a470}, idle: a469, walk: a470},
{"id": "pokemon:ariados:shiny", "dexId": 168, "name": "ariados", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a471, "walk": a472}, idle: a471, walk: a472},
{"id": "pokemon:armaldo:default", "dexId": 348, "name": "armaldo", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a473, "walk": a474}, idle: a473, walk: a474},
{"id": "pokemon:armaldo:shiny", "dexId": 348, "name": "armaldo", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a475, "walk": a476}, idle: a475, walk: a476},
{"id": "pokemon:aron:default", "dexId": 304, "name": "aron", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a477, "walk": a478}, idle: a477, walk: a478},
{"id": "pokemon:aron:shiny", "dexId": 304, "name": "aron", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a479, "walk": a480}, idle: a479, walk: a480},
{"id": "pokemon:articuno:default", "dexId": 144, "name": "articuno", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a481, "walk": a482}, idle: a481, walk: a482},
{"id": "pokemon:articuno:shiny", "dexId": 144, "name": "articuno", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a483, "walk": a484}, idle: a483, walk: a484},
{"id": "pokemon:audino:default", "dexId": 531, "name": "audino", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a485, "walk": a486}, idle: a485, walk: a486},
{"id": "pokemon:axew:default", "dexId": 610, "name": "axew", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a487, "walk": a488}, idle: a487, walk: a488},
{"id": "pokemon:azelf:default", "dexId": 482, "name": "azelf", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a489, "walk": a490}, idle: a489, walk: a490},
{"id": "pokemon:azelf:shiny", "dexId": 482, "name": "azelf", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a491, "walk": a492}, idle: a491, walk: a492},
{"id": "pokemon:azumarill:default", "dexId": 184, "name": "azumarill", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a493, "walk": a494}, idle: a493, walk: a494},
{"id": "pokemon:azumarill:shiny", "dexId": 184, "name": "azumarill", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a495, "walk": a496}, idle: a495, walk: a496},
{"id": "pokemon:azurill:default", "dexId": 298, "name": "azurill", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a497, "walk": a498}, idle: a497, walk: a498},
{"id": "pokemon:azurill:shiny", "dexId": 298, "name": "azurill", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a499, "walk": a500}, idle: a499, walk: a500},
{"id": "pokemon:bagon:default", "dexId": 371, "name": "bagon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a501, "walk": a502}, idle: a501, walk: a502},
{"id": "pokemon:bagon:shiny", "dexId": 371, "name": "bagon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a503, "walk": a504}, idle: a503, walk: a504},
{"id": "pokemon:baltoy:default", "dexId": 343, "name": "baltoy", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a505, "walk": a506}, idle: a505, walk: a506},
{"id": "pokemon:baltoy:shiny", "dexId": 343, "name": "baltoy", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a507, "walk": a508}, idle: a507, walk: a508},
{"id": "pokemon:banette:default", "dexId": 354, "name": "banette", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a509, "walk": a510}, idle: a509, walk: a510},
{"id": "pokemon:banette:shiny", "dexId": 354, "name": "banette", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a511, "walk": a512}, idle: a511, walk: a512},
{"id": "pokemon:barboach:default", "dexId": 339, "name": "barboach", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a513, "walk": a514}, idle: a513, walk: a514},
{"id": "pokemon:barboach:shiny", "dexId": 339, "name": "barboach", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a515, "walk": a516}, idle: a515, walk: a516},
{"id": "pokemon:basculin_blue_striped:default", "dexId": 550, "name": "basculin_blue_striped", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a517, "walk": a518}, idle: a517, walk: a518},
{"id": "pokemon:basculin_red_striped:default", "dexId": 550, "name": "basculin_red_striped", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a519, "walk": a520}, idle: a519, walk: a520},
{"id": "pokemon:bastiodon:default", "dexId": 411, "name": "bastiodon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a521, "walk": a522}, idle: a521, walk: a522},
{"id": "pokemon:bastiodon:shiny", "dexId": 411, "name": "bastiodon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a523, "walk": a524}, idle: a523, walk: a524},
{"id": "pokemon:bayleef:default", "dexId": 153, "name": "bayleef", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a525, "walk": a526}, idle: a525, walk: a526},
{"id": "pokemon:bayleef:shiny", "dexId": 153, "name": "bayleef", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a527, "walk": a528}, idle: a527, walk: a528},
{"id": "pokemon:beautifly:default", "dexId": 267, "name": "beautifly", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a529, "walk": a530}, idle: a529, walk: a530},
{"id": "pokemon:beautifly:shiny", "dexId": 267, "name": "beautifly", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a531, "walk": a532}, idle: a531, walk: a532},
{"id": "pokemon:beedrill:default", "dexId": 15, "name": "beedrill", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a533, "walk": a534}, idle: a533, walk: a534},
{"id": "pokemon:beedrill:shiny", "dexId": 15, "name": "beedrill", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a535, "walk": a536}, idle: a535, walk: a536},
{"id": "pokemon:beldum:default", "dexId": 374, "name": "beldum", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a537, "walk": a538}, idle: a537, walk: a538},
{"id": "pokemon:beldum:shiny", "dexId": 374, "name": "beldum", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a539, "walk": a540}, idle: a539, walk: a540},
{"id": "pokemon:bellossom:default", "dexId": 182, "name": "bellossom", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a541, "walk": a542}, idle: a541, walk: a542},
{"id": "pokemon:bellossom:shiny", "dexId": 182, "name": "bellossom", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a543, "walk": a544}, idle: a543, walk: a544},
{"id": "pokemon:bellsprout:default", "dexId": 69, "name": "bellsprout", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a545, "walk": a546}, idle: a545, walk: a546},
{"id": "pokemon:bellsprout:shiny", "dexId": 69, "name": "bellsprout", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a547, "walk": a548}, idle: a547, walk: a548},
{"id": "pokemon:bibarel:default", "dexId": 400, "name": "bibarel", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a549, "walk": a550}, idle: a549, walk: a550},
{"id": "pokemon:bibarel:shiny", "dexId": 400, "name": "bibarel", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a551, "walk": a552}, idle: a551, walk: a552},
{"id": "pokemon:bidoof:default", "dexId": 399, "name": "bidoof", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a553, "walk": a554}, idle: a553, walk: a554},
{"id": "pokemon:bidoof:shiny", "dexId": 399, "name": "bidoof", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a555, "walk": a556}, idle: a555, walk: a556},
{"id": "pokemon:blastoise:default", "dexId": 9, "name": "blastoise", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a557, "walk": a558}, idle: a557, walk: a558},
{"id": "pokemon:blastoise:shiny", "dexId": 9, "name": "blastoise", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a559, "walk": a560}, idle: a559, walk: a560},
{"id": "pokemon:blaziken:default", "dexId": 257, "name": "blaziken", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a561, "walk": a562}, idle: a561, walk: a562},
{"id": "pokemon:blaziken:shiny", "dexId": 257, "name": "blaziken", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a563, "walk": a564}, idle: a563, walk: a564},
{"id": "pokemon:blissey:default", "dexId": 242, "name": "blissey", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a565, "walk": a566}, idle: a565, walk: a566},
{"id": "pokemon:blissey:shiny", "dexId": 242, "name": "blissey", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a567, "walk": a568}, idle: a567, walk: a568},
{"id": "pokemon:boldore:default", "dexId": 525, "name": "boldore", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a569, "walk": a570}, idle: a569, walk: a570},
{"id": "pokemon:bonsly:default", "dexId": 438, "name": "bonsly", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a571, "walk": a572}, idle: a571, walk: a572},
{"id": "pokemon:bonsly:shiny", "dexId": 438, "name": "bonsly", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a573, "walk": a574}, idle: a573, walk: a574},
{"id": "pokemon:bouffalant:default", "dexId": 626, "name": "bouffalant", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a575, "walk": a576}, idle: a575, walk: a576},
{"id": "pokemon:braviary:default", "dexId": 628, "name": "braviary", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a577, "walk": a578}, idle: a577, walk: a578},
{"id": "pokemon:breloom:default", "dexId": 286, "name": "breloom", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a579, "walk": a580}, idle: a579, walk: a580},
{"id": "pokemon:breloom:shiny", "dexId": 286, "name": "breloom", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a581, "walk": a582}, idle: a581, walk: a582},
{"id": "pokemon:bronzong:default", "dexId": 437, "name": "bronzong", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a583, "walk": a584}, idle: a583, walk: a584},
{"id": "pokemon:bronzong:shiny", "dexId": 437, "name": "bronzong", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a585, "walk": a586}, idle: a585, walk: a586},
{"id": "pokemon:bronzor:default", "dexId": 436, "name": "bronzor", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a587, "walk": a588}, idle: a587, walk: a588},
{"id": "pokemon:bronzor:shiny", "dexId": 436, "name": "bronzor", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a589, "walk": a590}, idle: a589, walk: a590},
{"id": "pokemon:budew:default", "dexId": 406, "name": "budew", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a591, "walk": a592}, idle: a591, walk: a592},
{"id": "pokemon:budew:shiny", "dexId": 406, "name": "budew", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a593, "walk": a594}, idle: a593, walk: a594},
{"id": "pokemon:buizel:default", "dexId": 418, "name": "buizel", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a595, "walk": a596}, idle: a595, walk: a596},
{"id": "pokemon:buizel:shiny", "dexId": 418, "name": "buizel", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a597, "walk": a598}, idle: a597, walk: a598},
{"id": "pokemon:bulbasaur:default", "dexId": 1, "name": "bulbasaur", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a599, "walk": a600}, idle: a599, walk: a600},
{"id": "pokemon:bulbasaur:shiny", "dexId": 1, "name": "bulbasaur", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a601, "walk": a602}, idle: a601, walk: a602},
{"id": "pokemon:buneary:default", "dexId": 427, "name": "buneary", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a603, "walk": a604, "walk_left": a605}, idle: a603, walk: a604},
{"id": "pokemon:buneary:shiny", "dexId": 427, "name": "buneary", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a606, "walk": a607, "walk_left": a608}, idle: a606, walk: a607},
{"id": "pokemon:burmy_plant:default", "dexId": 412, "name": "burmy_plant", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a609, "walk": a610}, idle: a609, walk: a610},
{"id": "pokemon:burmy_plant:shiny", "dexId": 412, "name": "burmy_plant", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a611, "walk": a612}, idle: a611, walk: a612},
{"id": "pokemon:burmy_sandy:default", "dexId": 412, "name": "burmy_sandy", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a613, "walk": a614}, idle: a613, walk: a614},
{"id": "pokemon:burmy_sandy:shiny", "dexId": 412, "name": "burmy_sandy", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a615, "walk": a616}, idle: a615, walk: a616},
{"id": "pokemon:burmy_trash:default", "dexId": 412, "name": "burmy_trash", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a617, "walk": a618}, idle: a617, walk: a618},
{"id": "pokemon:burmy_trash:shiny", "dexId": 412, "name": "burmy_trash", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a619, "walk": a620}, idle: a619, walk: a620},
{"id": "pokemon:butterfree:default", "dexId": 12, "name": "butterfree", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a621, "walk": a622}, idle: a621, walk: a622},
{"id": "pokemon:butterfree:shiny", "dexId": 12, "name": "butterfree", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a623, "walk": a624}, idle: a623, walk: a624},
{"id": "pokemon:cacnea:default", "dexId": 331, "name": "cacnea", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a625, "walk": a626}, idle: a625, walk: a626},
{"id": "pokemon:cacnea:shiny", "dexId": 331, "name": "cacnea", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a627, "walk": a628}, idle: a627, walk: a628},
{"id": "pokemon:cacturne:default", "dexId": 332, "name": "cacturne", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a629, "walk": a630}, idle: a629, walk: a630},
{"id": "pokemon:cacturne:shiny", "dexId": 332, "name": "cacturne", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a631, "walk": a632}, idle: a631, walk: a632},
{"id": "pokemon:camerupt:default", "dexId": 323, "name": "camerupt", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a633, "walk": a634}, idle: a633, walk: a634},
{"id": "pokemon:camerupt:shiny", "dexId": 323, "name": "camerupt", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a635, "walk": a636}, idle: a635, walk: a636},
{"id": "pokemon:carnivine:default", "dexId": 455, "name": "carnivine", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a637, "walk": a638}, idle: a637, walk: a638},
{"id": "pokemon:carnivine:shiny", "dexId": 455, "name": "carnivine", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a639, "walk": a640}, idle: a639, walk: a640},
{"id": "pokemon:carvanha:default", "dexId": 318, "name": "carvanha", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a641, "walk": a642}, idle: a641, walk: a642},
{"id": "pokemon:carvanha:shiny", "dexId": 318, "name": "carvanha", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a643, "walk": a644}, idle: a643, walk: a644},
{"id": "pokemon:cascoon:default", "dexId": 268, "name": "cascoon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a645, "walk": a646}, idle: a645, walk: a646},
{"id": "pokemon:cascoon:shiny", "dexId": 268, "name": "cascoon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a647, "walk": a648}, idle: a647, walk: a648},
{"id": "pokemon:castform:default", "dexId": 351, "name": "castform", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a649, "walk": a650}, idle: a649, walk: a650},
{"id": "pokemon:castform:shiny", "dexId": 351, "name": "castform", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a651, "walk": a652}, idle: a651, walk: a652},
{"id": "pokemon:caterpie:default", "dexId": 10, "name": "caterpie", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a653, "walk": a654}, idle: a653, walk: a654},
{"id": "pokemon:caterpie:shiny", "dexId": 10, "name": "caterpie", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a655, "walk": a656}, idle: a655, walk: a656},
{"id": "pokemon:celebi:default", "dexId": 251, "name": "celebi", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a657, "walk": a658}, idle: a657, walk: a658},
{"id": "pokemon:celebi:shiny", "dexId": 251, "name": "celebi", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a659, "walk": a660}, idle: a659, walk: a660},
{"id": "pokemon:chansey:default", "dexId": 113, "name": "chansey", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a661, "walk": a662}, idle: a661, walk: a662},
{"id": "pokemon:chansey:shiny", "dexId": 113, "name": "chansey", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a663, "walk": a664}, idle: a663, walk: a664},
{"id": "pokemon:charizard:default", "dexId": 6, "name": "charizard", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a665, "walk": a666}, idle: a665, walk: a666},
{"id": "pokemon:charizard:shiny", "dexId": 6, "name": "charizard", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a667, "walk": a668}, idle: a667, walk: a668},
{"id": "pokemon:charmander:default", "dexId": 4, "name": "charmander", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a669, "walk": a670}, idle: a669, walk: a670},
{"id": "pokemon:charmander:shiny", "dexId": 4, "name": "charmander", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a671, "walk": a672}, idle: a671, walk: a672},
{"id": "pokemon:charmeleon:default", "dexId": 5, "name": "charmeleon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a673, "walk": a674}, idle: a673, walk: a674},
{"id": "pokemon:charmeleon:shiny", "dexId": 5, "name": "charmeleon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a675, "walk": a676}, idle: a675, walk: a676},
{"id": "pokemon:chatot:default", "dexId": 441, "name": "chatot", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a677, "walk": a678}, idle: a677, walk: a678},
{"id": "pokemon:chatot:shiny", "dexId": 441, "name": "chatot", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a679, "walk": a680}, idle: a679, walk: a680},
{"id": "pokemon:cherrim:default", "dexId": 421, "name": "cherrim", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a681, "walk": a682}, idle: a681, walk: a682},
{"id": "pokemon:cherrim:shiny", "dexId": 421, "name": "cherrim", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a683, "walk": a684}, idle: a683, walk: a684},
{"id": "pokemon:cherubi:default", "dexId": 420, "name": "cherubi", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a685, "walk": a686}, idle: a685, walk: a686},
{"id": "pokemon:cherubi:shiny", "dexId": 420, "name": "cherubi", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a687, "walk": a688}, idle: a687, walk: a688},
{"id": "pokemon:chikorita:default", "dexId": 152, "name": "chikorita", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a689, "walk": a690}, idle: a689, walk: a690},
{"id": "pokemon:chikorita:shiny", "dexId": 152, "name": "chikorita", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a691, "walk": a692}, idle: a691, walk: a692},
{"id": "pokemon:chimchar:default", "dexId": 390, "name": "chimchar", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a693, "walk": a694}, idle: a693, walk: a694},
{"id": "pokemon:chimchar:shiny", "dexId": 390, "name": "chimchar", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a695, "walk": a696}, idle: a695, walk: a696},
{"id": "pokemon:chimecho:default", "dexId": 358, "name": "chimecho", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a697, "walk": a698}, idle: a697, walk: a698},
{"id": "pokemon:chimecho:shiny", "dexId": 358, "name": "chimecho", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a699, "walk": a700}, idle: a699, walk: a700},
{"id": "pokemon:chinchou:default", "dexId": 170, "name": "chinchou", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a701, "walk": a702}, idle: a701, walk: a702},
{"id": "pokemon:chinchou:shiny", "dexId": 170, "name": "chinchou", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a703, "walk": a704}, idle: a703, walk: a704},
{"id": "pokemon:chingling:default", "dexId": 433, "name": "chingling", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a705, "walk": a706}, idle: a705, walk: a706},
{"id": "pokemon:chingling:shiny", "dexId": 433, "name": "chingling", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a707, "walk": a708}, idle: a707, walk: a708},
{"id": "pokemon:clamperl:default", "dexId": 366, "name": "clamperl", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a709, "walk": a710}, idle: a709, walk: a710},
{"id": "pokemon:clamperl:shiny", "dexId": 366, "name": "clamperl", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a711, "walk": a712}, idle: a711, walk: a712},
{"id": "pokemon:claydol:default", "dexId": 344, "name": "claydol", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a713, "walk": a714}, idle: a713, walk: a714},
{"id": "pokemon:claydol:shiny", "dexId": 344, "name": "claydol", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a715, "walk": a716}, idle: a715, walk: a716},
{"id": "pokemon:clefable:default", "dexId": 36, "name": "clefable", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a717, "walk": a718}, idle: a717, walk: a718},
{"id": "pokemon:clefable:shiny", "dexId": 36, "name": "clefable", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a719, "walk": a720}, idle: a719, walk: a720},
{"id": "pokemon:clefairy:default", "dexId": 35, "name": "clefairy", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a721, "walk": a722}, idle: a721, walk: a722},
{"id": "pokemon:clefairy:shiny", "dexId": 35, "name": "clefairy", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a723, "walk": a724}, idle: a723, walk: a724},
{"id": "pokemon:cleffa:default", "dexId": 173, "name": "cleffa", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a725, "walk": a726}, idle: a725, walk: a726},
{"id": "pokemon:cleffa:shiny", "dexId": 173, "name": "cleffa", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a727, "walk": a728}, idle: a727, walk: a728},
{"id": "pokemon:cloyster:default", "dexId": 91, "name": "cloyster", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a729, "walk": a730}, idle: a729, walk: a730},
{"id": "pokemon:cloyster:shiny", "dexId": 91, "name": "cloyster", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a731, "walk": a732}, idle: a731, walk: a732},
{"id": "pokemon:cobalion:default", "dexId": 638, "name": "cobalion", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a733, "walk": a734}, idle: a733, walk: a734},
{"id": "pokemon:combee_female:default", "dexId": 415, "name": "combee_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a735, "walk": a736}, idle: a735, walk: a736},
{"id": "pokemon:combee_female:shiny", "dexId": 415, "name": "combee_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a737, "walk": a738}, idle: a737, walk: a738},
{"id": "pokemon:combee_male:default", "dexId": 415, "name": "combee_male", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a739, "walk": a740}, idle: a739, walk: a740},
{"id": "pokemon:combee_male:shiny", "dexId": 415, "name": "combee_male", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a741, "walk": a742}, idle: a741, walk: a742},
{"id": "pokemon:combusken:default", "dexId": 256, "name": "combusken", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a743, "walk": a744}, idle: a743, walk: a744},
{"id": "pokemon:combusken:shiny", "dexId": 256, "name": "combusken", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a745, "walk": a746}, idle: a745, walk: a746},
{"id": "pokemon:corphish:default", "dexId": 341, "name": "corphish", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a747, "walk": a748}, idle: a747, walk: a748},
{"id": "pokemon:corphish:shiny", "dexId": 341, "name": "corphish", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a749, "walk": a750}, idle: a749, walk: a750},
{"id": "pokemon:corsola:default", "dexId": 222, "name": "corsola", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a751, "walk": a752}, idle: a751, walk: a752},
{"id": "pokemon:corsola:shiny", "dexId": 222, "name": "corsola", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a753, "walk": a754}, idle: a753, walk: a754},
{"id": "pokemon:cottonee:default", "dexId": 546, "name": "cottonee", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a755, "walk": a756}, idle: a755, walk: a756},
{"id": "pokemon:cradily:default", "dexId": 346, "name": "cradily", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a757, "walk": a758}, idle: a757, walk: a758},
{"id": "pokemon:cradily:shiny", "dexId": 346, "name": "cradily", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a759, "walk": a760}, idle: a759, walk: a760},
{"id": "pokemon:cranidos:default", "dexId": 408, "name": "cranidos", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a761, "walk": a762}, idle: a761, walk: a762},
{"id": "pokemon:cranidos:shiny", "dexId": 408, "name": "cranidos", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a763, "walk": a764}, idle: a763, walk: a764},
{"id": "pokemon:crawdaunt:default", "dexId": 342, "name": "crawdaunt", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a765, "walk": a766}, idle: a765, walk: a766},
{"id": "pokemon:crawdaunt:shiny", "dexId": 342, "name": "crawdaunt", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a767, "walk": a768}, idle: a767, walk: a768},
{"id": "pokemon:cresselia:default", "dexId": 488, "name": "cresselia", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a769, "walk": a770}, idle: a769, walk: a770},
{"id": "pokemon:cresselia:shiny", "dexId": 488, "name": "cresselia", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a771, "walk": a772}, idle: a771, walk: a772},
{"id": "pokemon:croagunk:default", "dexId": 453, "name": "croagunk", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a773, "walk": a774}, idle: a773, walk: a774},
{"id": "pokemon:croagunk:shiny", "dexId": 453, "name": "croagunk", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a775, "walk": a776}, idle: a775, walk: a776},
{"id": "pokemon:crobat:default", "dexId": 169, "name": "crobat", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a777, "walk": a778}, idle: a777, walk: a778},
{"id": "pokemon:crobat:shiny", "dexId": 169, "name": "crobat", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a779, "walk": a780}, idle: a779, walk: a780},
{"id": "pokemon:croconaw:default", "dexId": 159, "name": "croconaw", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a781, "walk": a782}, idle: a781, walk: a782},
{"id": "pokemon:croconaw:shiny", "dexId": 159, "name": "croconaw", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a783, "walk": a784}, idle: a783, walk: a784},
{"id": "pokemon:crustle:default", "dexId": 558, "name": "crustle", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a785, "walk": a786}, idle: a785, walk: a786},
{"id": "pokemon:cubchoo:default", "dexId": 613, "name": "cubchoo", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a787, "walk": a788}, idle: a787, walk: a788},
{"id": "pokemon:cubone:default", "dexId": 104, "name": "cubone", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a789, "walk": a790}, idle: a789, walk: a790},
{"id": "pokemon:cubone:shiny", "dexId": 104, "name": "cubone", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a791, "walk": a792}, idle: a791, walk: a792},
{"id": "pokemon:cyndaquil:default", "dexId": 155, "name": "cyndaquil", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a793, "walk": a794}, idle: a793, walk: a794},
{"id": "pokemon:cyndaquil:shiny", "dexId": 155, "name": "cyndaquil", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a795, "walk": a796}, idle: a795, walk: a796},
{"id": "pokemon:darkrai:default", "dexId": 491, "name": "darkrai", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a797, "walk": a798}, idle: a797, walk: a798},
{"id": "pokemon:darkrai:shiny", "dexId": 491, "name": "darkrai", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a799, "walk": a800}, idle: a799, walk: a800},
{"id": "pokemon:deerling_autumn:default", "dexId": 585, "name": "deerling_autumn", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a801, "walk": a802}, idle: a801, walk: a802},
{"id": "pokemon:deerling_spring:default", "dexId": 585, "name": "deerling_spring", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a803, "walk": a804}, idle: a803, walk: a804},
{"id": "pokemon:deerling_summer:default", "dexId": 585, "name": "deerling_summer", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a805, "walk": a806}, idle: a805, walk: a806},
{"id": "pokemon:deerling_winter:default", "dexId": 585, "name": "deerling_winter", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a807, "walk": a808}, idle: a807, walk: a808},
{"id": "pokemon:delcatty:default", "dexId": 301, "name": "delcatty", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a809, "walk": a810}, idle: a809, walk: a810},
{"id": "pokemon:delcatty:shiny", "dexId": 301, "name": "delcatty", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a811, "walk": a812}, idle: a811, walk: a812},
{"id": "pokemon:delibird:default", "dexId": 225, "name": "delibird", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a813, "walk": a814}, idle: a813, walk: a814},
{"id": "pokemon:delibird:shiny", "dexId": 225, "name": "delibird", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a815, "walk": a816}, idle: a815, walk: a816},
{"id": "pokemon:deoxys:default", "dexId": 386, "name": "deoxys", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a817, "walk": a818, "walk_left": a819}, idle: a817, walk: a818},
{"id": "pokemon:deoxys:shiny", "dexId": 386, "name": "deoxys", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a820, "walk": a821, "walk_left": a822}, idle: a820, walk: a821},
{"id": "pokemon:deoxys_attack:default", "dexId": 386, "name": "deoxys_attack", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a823, "walk": a824, "walk_left": a825}, idle: a823, walk: a824},
{"id": "pokemon:deoxys_attack:shiny", "dexId": 386, "name": "deoxys_attack", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a826, "walk": a827, "walk_left": a828}, idle: a826, walk: a827},
{"id": "pokemon:deoxys_defense:default", "dexId": 386, "name": "deoxys_defense", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a829, "walk": a830}, idle: a829, walk: a830},
{"id": "pokemon:deoxys_defense:shiny", "dexId": 386, "name": "deoxys_defense", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a831, "walk": a832}, idle: a831, walk: a832},
{"id": "pokemon:deoxys_speed:default", "dexId": 386, "name": "deoxys_speed", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a833, "walk": a834, "walk_left": a835}, idle: a833, walk: a834},
{"id": "pokemon:deoxys_speed:shiny", "dexId": 386, "name": "deoxys_speed", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a836, "walk": a837, "walk_left": a838}, idle: a836, walk: a837},
{"id": "pokemon:dewgong:default", "dexId": 87, "name": "dewgong", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a839, "walk": a840}, idle: a839, walk: a840},
{"id": "pokemon:dewgong:shiny", "dexId": 87, "name": "dewgong", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a841, "walk": a842}, idle: a841, walk: a842},
{"id": "pokemon:dialga:default", "dexId": 483, "name": "dialga", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a843, "walk": a844}, idle: a843, walk: a844},
{"id": "pokemon:dialga:shiny", "dexId": 483, "name": "dialga", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a845, "walk": a846}, idle: a845, walk: a846},
{"id": "pokemon:diglett:default", "dexId": 50, "name": "diglett", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a847, "walk": a848}, idle: a847, walk: a848},
{"id": "pokemon:diglett:shiny", "dexId": 50, "name": "diglett", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a849, "walk": a850}, idle: a849, walk: a850},
{"id": "pokemon:ditto:default", "dexId": 132, "name": "ditto", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a851, "walk": a852}, idle: a851, walk: a852},
{"id": "pokemon:ditto:shiny", "dexId": 132, "name": "ditto", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a853, "walk": a854}, idle: a853, walk: a854},
{"id": "pokemon:dodrio:default", "dexId": 85, "name": "dodrio", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a855, "walk": a856}, idle: a855, walk: a856},
{"id": "pokemon:dodrio:shiny", "dexId": 85, "name": "dodrio", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a857, "walk": a858}, idle: a857, walk: a858},
{"id": "pokemon:doduo:default", "dexId": 84, "name": "doduo", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a859, "walk": a860}, idle: a859, walk: a860},
{"id": "pokemon:doduo:shiny", "dexId": 84, "name": "doduo", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a861, "walk": a862}, idle: a861, walk: a862},
{"id": "pokemon:donphan:default", "dexId": 232, "name": "donphan", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a863, "walk": a864}, idle: a863, walk: a864},
{"id": "pokemon:donphan:shiny", "dexId": 232, "name": "donphan", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a865, "walk": a866}, idle: a865, walk: a866},
{"id": "pokemon:dragonair:default", "dexId": 148, "name": "dragonair", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a867, "walk": a868}, idle: a867, walk: a868},
{"id": "pokemon:dragonair:shiny", "dexId": 148, "name": "dragonair", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a869, "walk": a870}, idle: a869, walk: a870},
{"id": "pokemon:dragonite:default", "dexId": 149, "name": "dragonite", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a871, "walk": a872}, idle: a871, walk: a872},
{"id": "pokemon:dragonite:shiny", "dexId": 149, "name": "dragonite", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a873, "walk": a874}, idle: a873, walk: a874},
{"id": "pokemon:drapion:default", "dexId": 452, "name": "drapion", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a875, "walk": a876}, idle: a875, walk: a876},
{"id": "pokemon:drapion:shiny", "dexId": 452, "name": "drapion", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a877, "walk": a878}, idle: a877, walk: a878},
{"id": "pokemon:dratini:default", "dexId": 147, "name": "dratini", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a879, "walk": a880}, idle: a879, walk: a880},
{"id": "pokemon:dratini:shiny", "dexId": 147, "name": "dratini", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a881, "walk": a882}, idle: a881, walk: a882},
{"id": "pokemon:drifblim:default", "dexId": 426, "name": "drifblim", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a883, "walk": a884}, idle: a883, walk: a884},
{"id": "pokemon:drifblim:shiny", "dexId": 426, "name": "drifblim", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a885, "walk": a886}, idle: a885, walk: a886},
{"id": "pokemon:drifloon:default", "dexId": 425, "name": "drifloon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a887, "walk": a888}, idle: a887, walk: a888},
{"id": "pokemon:drifloon:shiny", "dexId": 425, "name": "drifloon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a889, "walk": a890}, idle: a889, walk: a890},
{"id": "pokemon:drilbur:default", "dexId": 529, "name": "drilbur", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a891, "walk": a892, "walk_left": a893}, idle: a891, walk: a892},
{"id": "pokemon:drowzee:default", "dexId": 96, "name": "drowzee", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a894, "walk": a895}, idle: a894, walk: a895},
{"id": "pokemon:drowzee:shiny", "dexId": 96, "name": "drowzee", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a896, "walk": a897}, idle: a896, walk: a897},
{"id": "pokemon:druddigon:default", "dexId": 621, "name": "druddigon", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a898, "walk": a899}, idle: a898, walk: a899},
{"id": "pokemon:ducklett:default", "dexId": 580, "name": "ducklett", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a900, "walk": a901}, idle: a900, walk: a901},
{"id": "pokemon:dugtrio:default", "dexId": 51, "name": "dugtrio", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a902, "walk": a903}, idle: a902, walk: a903},
{"id": "pokemon:dugtrio:shiny", "dexId": 51, "name": "dugtrio", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a904, "walk": a905}, idle: a904, walk: a905},
{"id": "pokemon:dunsparce:default", "dexId": 206, "name": "dunsparce", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a906, "walk": a907}, idle: a906, walk: a907},
{"id": "pokemon:dunsparce:shiny", "dexId": 206, "name": "dunsparce", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a908, "walk": a909}, idle: a908, walk: a909},
{"id": "pokemon:duosion:default", "dexId": 578, "name": "duosion", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a910, "walk": a911}, idle: a910, walk: a911},
{"id": "pokemon:durant:default", "dexId": 632, "name": "durant", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a912, "walk": a913}, idle: a912, walk: a913},
{"id": "pokemon:dusclops:default", "dexId": 356, "name": "dusclops", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a914, "walk": a915}, idle: a914, walk: a915},
{"id": "pokemon:dusclops:shiny", "dexId": 356, "name": "dusclops", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a916, "walk": a917}, idle: a916, walk: a917},
{"id": "pokemon:dusknoir:default", "dexId": 477, "name": "dusknoir", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a918, "walk": a919}, idle: a918, walk: a919},
{"id": "pokemon:dusknoir:shiny", "dexId": 477, "name": "dusknoir", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a920, "walk": a921}, idle: a920, walk: a921},
{"id": "pokemon:duskull:default", "dexId": 355, "name": "duskull", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a922, "walk": a923}, idle: a922, walk: a923},
{"id": "pokemon:duskull:shiny", "dexId": 355, "name": "duskull", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a924, "walk": a925}, idle: a924, walk: a925},
{"id": "pokemon:dustox:default", "dexId": 269, "name": "dustox", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a926, "walk": a927}, idle: a926, walk: a927},
{"id": "pokemon:dustox:shiny", "dexId": 269, "name": "dustox", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a928, "walk": a929}, idle: a928, walk: a929},
{"id": "pokemon:eevee:default", "dexId": 133, "name": "eevee", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a930, "walk": a931}, idle: a930, walk: a931},
{"id": "pokemon:eevee:shiny", "dexId": 133, "name": "eevee", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a932, "walk": a933}, idle: a932, walk: a933},
{"id": "pokemon:ekans:default", "dexId": 23, "name": "ekans", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a934, "walk": a935}, idle: a934, walk: a935},
{"id": "pokemon:ekans:shiny", "dexId": 23, "name": "ekans", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a936, "walk": a937}, idle: a936, walk: a937},
{"id": "pokemon:electabuzz:default", "dexId": 125, "name": "electabuzz", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a938, "walk": a939}, idle: a938, walk: a939},
{"id": "pokemon:electabuzz:shiny", "dexId": 125, "name": "electabuzz", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a940, "walk": a941}, idle: a940, walk: a941},
{"id": "pokemon:electivire:default", "dexId": 466, "name": "electivire", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a942, "walk": a943}, idle: a942, walk: a943},
{"id": "pokemon:electivire:shiny", "dexId": 466, "name": "electivire", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a944, "walk": a945}, idle: a944, walk: a945},
{"id": "pokemon:electrike:default", "dexId": 309, "name": "electrike", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a946, "walk": a947}, idle: a946, walk: a947},
{"id": "pokemon:electrike:shiny", "dexId": 309, "name": "electrike", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a948, "walk": a949}, idle: a948, walk: a949},
{"id": "pokemon:electrode:default", "dexId": 101, "name": "electrode", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a950, "walk": a951}, idle: a950, walk: a951},
{"id": "pokemon:electrode:shiny", "dexId": 101, "name": "electrode", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a952, "walk": a953}, idle: a952, walk: a953},
{"id": "pokemon:elekid:default", "dexId": 239, "name": "elekid", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a954, "walk": a955}, idle: a954, walk: a955},
{"id": "pokemon:elekid:shiny", "dexId": 239, "name": "elekid", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a956, "walk": a957}, idle: a956, walk: a957},
{"id": "pokemon:elgyem:default", "dexId": 605, "name": "elgyem", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a958, "walk": a959}, idle: a958, walk: a959},
{"id": "pokemon:emolga:default", "dexId": 587, "name": "emolga", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a960, "walk": a961}, idle: a960, walk: a961},
{"id": "pokemon:empoleon:default", "dexId": 395, "name": "empoleon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a962, "walk": a963}, idle: a962, walk: a963},
{"id": "pokemon:empoleon:shiny", "dexId": 395, "name": "empoleon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a964, "walk": a965}, idle: a964, walk: a965},
{"id": "pokemon:entei:default", "dexId": 244, "name": "entei", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a966, "walk": a967}, idle: a966, walk: a967},
{"id": "pokemon:entei:shiny", "dexId": 244, "name": "entei", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a968, "walk": a969}, idle: a968, walk: a969},
{"id": "pokemon:espeon:default", "dexId": 196, "name": "espeon", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a970, "walk": a971}, idle: a970, walk: a971},
{"id": "pokemon:espeon:shiny", "dexId": 196, "name": "espeon", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a972, "walk": a973}, idle: a972, walk: a973},
{"id": "pokemon:exeggcute:default", "dexId": 102, "name": "exeggcute", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a974, "walk": a975}, idle: a974, walk: a975},
{"id": "pokemon:exeggcute:shiny", "dexId": 102, "name": "exeggcute", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a976, "walk": a977}, idle: a976, walk: a977},
{"id": "pokemon:exeggutor:default", "dexId": 103, "name": "exeggutor", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a978, "walk": a979}, idle: a978, walk: a979},
{"id": "pokemon:exeggutor:shiny", "dexId": 103, "name": "exeggutor", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a980, "walk": a981}, idle: a980, walk: a981},
{"id": "pokemon:exploud:default", "dexId": 295, "name": "exploud", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a982, "walk": a983}, idle: a982, walk: a983},
{"id": "pokemon:exploud:shiny", "dexId": 295, "name": "exploud", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a984, "walk": a985}, idle: a984, walk: a985},
{"id": "pokemon:farfetchd:default", "dexId": 83, "name": "farfetchd", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a986, "walk": a987}, idle: a986, walk: a987},
{"id": "pokemon:farfetchd:shiny", "dexId": 83, "name": "farfetchd", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a988, "walk": a989}, idle: a988, walk: a989},
{"id": "pokemon:fearow:default", "dexId": 22, "name": "fearow", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a990, "walk": a991}, idle: a990, walk: a991},
{"id": "pokemon:fearow:shiny", "dexId": 22, "name": "fearow", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a992, "walk": a993}, idle: a992, walk: a993},
{"id": "pokemon:feebas:default", "dexId": 349, "name": "feebas", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a994, "walk": a995}, idle: a994, walk: a995},
{"id": "pokemon:feebas:shiny", "dexId": 349, "name": "feebas", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a996, "walk": a997}, idle: a996, walk: a997},
{"id": "pokemon:feraligatr:default", "dexId": 160, "name": "feraligatr", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a998, "walk": a999}, idle: a998, walk: a999},
{"id": "pokemon:feraligatr:shiny", "dexId": 160, "name": "feraligatr", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1000, "walk": a1001}, idle: a1000, walk: a1001},
{"id": "pokemon:finneon:default", "dexId": 456, "name": "finneon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1002, "walk": a1003}, idle: a1002, walk: a1003},
{"id": "pokemon:finneon:shiny", "dexId": 456, "name": "finneon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1004, "walk": a1005}, idle: a1004, walk: a1005},
{"id": "pokemon:flaaffy:default", "dexId": 180, "name": "flaaffy", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1006, "walk": a1007}, idle: a1006, walk: a1007},
{"id": "pokemon:flaaffy:shiny", "dexId": 180, "name": "flaaffy", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1008, "walk": a1009}, idle: a1008, walk: a1009},
{"id": "pokemon:flareon:default", "dexId": 136, "name": "flareon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1010, "walk": a1011}, idle: a1010, walk: a1011},
{"id": "pokemon:flareon:shiny", "dexId": 136, "name": "flareon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1012, "walk": a1013}, idle: a1012, walk: a1013},
{"id": "pokemon:floatzel:default", "dexId": 419, "name": "floatzel", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1014, "walk": a1015}, idle: a1014, walk: a1015},
{"id": "pokemon:floatzel:shiny", "dexId": 419, "name": "floatzel", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1016, "walk": a1017}, idle: a1016, walk: a1017},
{"id": "pokemon:flygon:default", "dexId": 330, "name": "flygon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1018, "walk": a1019}, idle: a1018, walk: a1019},
{"id": "pokemon:flygon:shiny", "dexId": 330, "name": "flygon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1020, "walk": a1021}, idle: a1020, walk: a1021},
{"id": "pokemon:forretress:default", "dexId": 205, "name": "forretress", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1022, "walk": a1023}, idle: a1022, walk: a1023},
{"id": "pokemon:forretress:shiny", "dexId": 205, "name": "forretress", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1024, "walk": a1025}, idle: a1024, walk: a1025},
{"id": "pokemon:froslass:default", "dexId": 478, "name": "froslass", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1026, "walk": a1027}, idle: a1026, walk: a1027},
{"id": "pokemon:froslass:shiny", "dexId": 478, "name": "froslass", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1028, "walk": a1029}, idle: a1028, walk: a1029},
{"id": "pokemon:furret:default", "dexId": 162, "name": "furret", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1030, "walk": a1031}, idle: a1030, walk: a1031},
{"id": "pokemon:furret:shiny", "dexId": 162, "name": "furret", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1032, "walk": a1033}, idle: a1032, walk: a1033},
{"id": "pokemon:gabite:default", "dexId": 444, "name": "gabite", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1034, "walk": a1035}, idle: a1034, walk: a1035},
{"id": "pokemon:gabite:shiny", "dexId": 444, "name": "gabite", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1036, "walk": a1037}, idle: a1036, walk: a1037},
{"id": "pokemon:gabite_female:default", "dexId": 444, "name": "gabite_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1038, "walk": a1039}, idle: a1038, walk: a1039},
{"id": "pokemon:gabite_female:shiny", "dexId": 444, "name": "gabite_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1040, "walk": a1041}, idle: a1040, walk: a1041},
{"id": "pokemon:gallade:default", "dexId": 475, "name": "gallade", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1042, "walk": a1043}, idle: a1042, walk: a1043},
{"id": "pokemon:gallade:shiny", "dexId": 475, "name": "gallade", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1044, "walk": a1045}, idle: a1044, walk: a1045},
{"id": "pokemon:galvantula:default", "dexId": 596, "name": "galvantula", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1046, "walk": a1047}, idle: a1046, walk: a1047},
{"id": "pokemon:garbodor:default", "dexId": 569, "name": "garbodor", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1048, "walk": a1049, "walk_left": a1050}, idle: a1048, walk: a1049},
{"id": "pokemon:garchomp:default", "dexId": 445, "name": "garchomp", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1051, "walk": a1052, "walk_left": a1053}, idle: a1051, walk: a1052},
{"id": "pokemon:garchomp:shiny", "dexId": 445, "name": "garchomp", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1054, "walk": a1055, "walk_left": a1056}, idle: a1054, walk: a1055},
{"id": "pokemon:garchomp_female:default", "dexId": 445, "name": "garchomp_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1057, "walk": a1058, "walk_left": a1059}, idle: a1057, walk: a1058},
{"id": "pokemon:garchomp_female:shiny", "dexId": 445, "name": "garchomp_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1060, "walk": a1061, "walk_left": a1062}, idle: a1060, walk: a1061},
{"id": "pokemon:gardevoir:default", "dexId": 282, "name": "gardevoir", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1063, "walk": a1064}, idle: a1063, walk: a1064},
{"id": "pokemon:gardevoir:shiny", "dexId": 282, "name": "gardevoir", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1065, "walk": a1066}, idle: a1065, walk: a1066},
{"id": "pokemon:gastly:default", "dexId": 92, "name": "gastly", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1067, "walk": a1068}, idle: a1067, walk: a1068},
{"id": "pokemon:gastly:shiny", "dexId": 92, "name": "gastly", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1069, "walk": a1070}, idle: a1069, walk: a1070},
{"id": "pokemon:gastrodon_east:default", "dexId": 423, "name": "gastrodon_east", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1071, "walk": a1072}, idle: a1071, walk: a1072},
{"id": "pokemon:gastrodon_east:shiny", "dexId": 423, "name": "gastrodon_east", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1073, "walk": a1074}, idle: a1073, walk: a1074},
{"id": "pokemon:gastrodon_west:default", "dexId": 423, "name": "gastrodon_west", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1075, "walk": a1076}, idle: a1075, walk: a1076},
{"id": "pokemon:gastrodon_west:shiny", "dexId": 423, "name": "gastrodon_west", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1077, "walk": a1078}, idle: a1077, walk: a1078},
{"id": "pokemon:gengar:default", "dexId": 94, "name": "gengar", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1079, "walk": a1080}, idle: a1079, walk: a1080},
{"id": "pokemon:gengar:shiny", "dexId": 94, "name": "gengar", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1081, "walk": a1082}, idle: a1081, walk: a1082},
{"id": "pokemon:geodude:default", "dexId": 74, "name": "geodude", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1083, "walk": a1084}, idle: a1083, walk: a1084},
{"id": "pokemon:geodude:shiny", "dexId": 74, "name": "geodude", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1085, "walk": a1086}, idle: a1085, walk: a1086},
{"id": "pokemon:gible:default", "dexId": 443, "name": "gible", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1087, "walk": a1088, "walk_left": a1089}, idle: a1087, walk: a1088},
{"id": "pokemon:gible:shiny", "dexId": 443, "name": "gible", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1090, "walk": a1091, "walk_left": a1092}, idle: a1090, walk: a1091},
{"id": "pokemon:gible_female:default", "dexId": 443, "name": "gible_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1093, "walk": a1094, "walk_left": a1095}, idle: a1093, walk: a1094},
{"id": "pokemon:gible_female:shiny", "dexId": 443, "name": "gible_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1096, "walk": a1097, "walk_left": a1098}, idle: a1096, walk: a1097},
{"id": "pokemon:girafarig:default", "dexId": 203, "name": "girafarig", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1099, "walk": a1100}, idle: a1099, walk: a1100},
{"id": "pokemon:girafarig:shiny", "dexId": 203, "name": "girafarig", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1101, "walk": a1102}, idle: a1101, walk: a1102},
{"id": "pokemon:giratina:default", "dexId": 487, "name": "giratina", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1103, "walk": a1104}, idle: a1103, walk: a1104},
{"id": "pokemon:giratina:shiny", "dexId": 487, "name": "giratina", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1105, "walk": a1106}, idle: a1105, walk: a1106},
{"id": "pokemon:giratina_origin:default", "dexId": 487, "name": "giratina_origin", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1107, "walk": a1108}, idle: a1107, walk: a1108},
{"id": "pokemon:giratina_origin:shiny", "dexId": 487, "name": "giratina_origin", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1109, "walk": a1110}, idle: a1109, walk: a1110},
{"id": "pokemon:glaceon:default", "dexId": 471, "name": "glaceon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1111, "walk": a1112}, idle: a1111, walk: a1112},
{"id": "pokemon:glaceon:shiny", "dexId": 471, "name": "glaceon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1113, "walk": a1114}, idle: a1113, walk: a1114},
{"id": "pokemon:glalie:default", "dexId": 362, "name": "glalie", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1115, "walk": a1116}, idle: a1115, walk: a1116},
{"id": "pokemon:glalie:shiny", "dexId": 362, "name": "glalie", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1117, "walk": a1118}, idle: a1117, walk: a1118},
{"id": "pokemon:glameow:default", "dexId": 431, "name": "glameow", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1119, "walk": a1120}, idle: a1119, walk: a1120},
{"id": "pokemon:glameow:shiny", "dexId": 431, "name": "glameow", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1121, "walk": a1122}, idle: a1121, walk: a1122},
{"id": "pokemon:gligar:default", "dexId": 207, "name": "gligar", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1123, "walk": a1124}, idle: a1123, walk: a1124},
{"id": "pokemon:gligar:shiny", "dexId": 207, "name": "gligar", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1125, "walk": a1126}, idle: a1125, walk: a1126},
{"id": "pokemon:gliscor:default", "dexId": 472, "name": "gliscor", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1127, "walk": a1128}, idle: a1127, walk: a1128},
{"id": "pokemon:gliscor:shiny", "dexId": 472, "name": "gliscor", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1129, "walk": a1130}, idle: a1129, walk: a1130},
{"id": "pokemon:gloom:default", "dexId": 44, "name": "gloom", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1131, "walk": a1132}, idle: a1131, walk: a1132},
{"id": "pokemon:gloom:shiny", "dexId": 44, "name": "gloom", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1133, "walk": a1134}, idle: a1133, walk: a1134},
{"id": "pokemon:golbat:default", "dexId": 42, "name": "golbat", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1135, "walk": a1136}, idle: a1135, walk: a1136},
{"id": "pokemon:golbat:shiny", "dexId": 42, "name": "golbat", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1137, "walk": a1138}, idle: a1137, walk: a1138},
{"id": "pokemon:goldeen:default", "dexId": 118, "name": "goldeen", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1139, "walk": a1140}, idle: a1139, walk: a1140},
{"id": "pokemon:goldeen:shiny", "dexId": 118, "name": "goldeen", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1141, "walk": a1142}, idle: a1141, walk: a1142},
{"id": "pokemon:golduck:default", "dexId": 55, "name": "golduck", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1143, "walk": a1144}, idle: a1143, walk: a1144},
{"id": "pokemon:golduck:shiny", "dexId": 55, "name": "golduck", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1145, "walk": a1146}, idle: a1145, walk: a1146},
{"id": "pokemon:golem:default", "dexId": 76, "name": "golem", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1147, "walk": a1148}, idle: a1147, walk: a1148},
{"id": "pokemon:golem:shiny", "dexId": 76, "name": "golem", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1149, "walk": a1150}, idle: a1149, walk: a1150},
{"id": "pokemon:golett:default", "dexId": 622, "name": "golett", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1151, "walk": a1152}, idle: a1151, walk: a1152},
{"id": "pokemon:gorebyss:default", "dexId": 368, "name": "gorebyss", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1153, "walk": a1154}, idle: a1153, walk: a1154},
{"id": "pokemon:gorebyss:shiny", "dexId": 368, "name": "gorebyss", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1155, "walk": a1156}, idle: a1155, walk: a1156},
{"id": "pokemon:gorthorita:default", "dexId": 575, "name": "gorthorita", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1157, "walk": a1158}, idle: a1157, walk: a1158},
{"id": "pokemon:granbull:default", "dexId": 210, "name": "granbull", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1159, "walk": a1160}, idle: a1159, walk: a1160},
{"id": "pokemon:granbull:shiny", "dexId": 210, "name": "granbull", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1161, "walk": a1162}, idle: a1161, walk: a1162},
{"id": "pokemon:graveler:default", "dexId": 75, "name": "graveler", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1163, "walk": a1164}, idle: a1163, walk: a1164},
{"id": "pokemon:graveler:shiny", "dexId": 75, "name": "graveler", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1165, "walk": a1166}, idle: a1165, walk: a1166},
{"id": "pokemon:grimer:default", "dexId": 88, "name": "grimer", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1167, "walk": a1168}, idle: a1167, walk: a1168},
{"id": "pokemon:grimer:shiny", "dexId": 88, "name": "grimer", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1169, "walk": a1170}, idle: a1169, walk: a1170},
{"id": "pokemon:grotle:default", "dexId": 388, "name": "grotle", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1171, "walk": a1172}, idle: a1171, walk: a1172},
{"id": "pokemon:grotle:shiny", "dexId": 388, "name": "grotle", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1173, "walk": a1174}, idle: a1173, walk: a1174},
{"id": "pokemon:groudon:default", "dexId": 383, "name": "groudon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1175, "walk": a1176}, idle: a1175, walk: a1176},
{"id": "pokemon:groudon:shiny", "dexId": 383, "name": "groudon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1177, "walk": a1178}, idle: a1177, walk: a1178},
{"id": "pokemon:grovyle:default", "dexId": 253, "name": "grovyle", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1179, "walk": a1180}, idle: a1179, walk: a1180},
{"id": "pokemon:grovyle:shiny", "dexId": 253, "name": "grovyle", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1181, "walk": a1182}, idle: a1181, walk: a1182},
{"id": "pokemon:growlithe:default", "dexId": 58, "name": "growlithe", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1183, "walk": a1184}, idle: a1183, walk: a1184},
{"id": "pokemon:growlithe:shiny", "dexId": 58, "name": "growlithe", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1185, "walk": a1186}, idle: a1185, walk: a1186},
{"id": "pokemon:grumpig:default", "dexId": 326, "name": "grumpig", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1187, "walk": a1188}, idle: a1187, walk: a1188},
{"id": "pokemon:grumpig:shiny", "dexId": 326, "name": "grumpig", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1189, "walk": a1190}, idle: a1189, walk: a1190},
{"id": "pokemon:gulpin:default", "dexId": 316, "name": "gulpin", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1191, "walk": a1192}, idle: a1191, walk: a1192},
{"id": "pokemon:gulpin:shiny", "dexId": 316, "name": "gulpin", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1193, "walk": a1194}, idle: a1193, walk: a1194},
{"id": "pokemon:gurdurr:default", "dexId": 533, "name": "gurdurr", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1195, "walk": a1196}, idle: a1195, walk: a1196},
{"id": "pokemon:gyarados:default", "dexId": 130, "name": "gyarados", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1197, "walk": a1198}, idle: a1197, walk: a1198},
{"id": "pokemon:gyarados:shiny", "dexId": 130, "name": "gyarados", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1199, "walk": a1200}, idle: a1199, walk: a1200},
{"id": "pokemon:happiny:default", "dexId": 440, "name": "happiny", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1201, "walk": a1202, "walk_left": a1203}, idle: a1201, walk: a1202},
{"id": "pokemon:happiny:shiny", "dexId": 440, "name": "happiny", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1204, "walk": a1205, "walk_left": a1206}, idle: a1204, walk: a1205},
{"id": "pokemon:hariyama:default", "dexId": 297, "name": "hariyama", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1207, "walk": a1208}, idle: a1207, walk: a1208},
{"id": "pokemon:hariyama:shiny", "dexId": 297, "name": "hariyama", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1209, "walk": a1210}, idle: a1209, walk: a1210},
{"id": "pokemon:haunter:default", "dexId": 93, "name": "haunter", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1211, "walk": a1212}, idle: a1211, walk: a1212},
{"id": "pokemon:haunter:shiny", "dexId": 93, "name": "haunter", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1213, "walk": a1214}, idle: a1213, walk: a1214},
{"id": "pokemon:heatmor:default", "dexId": 631, "name": "heatmor", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1215, "walk": a1216, "walk_left": a1217}, idle: a1215, walk: a1216},
{"id": "pokemon:heatran:default", "dexId": 485, "name": "heatran", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1218, "walk": a1219}, idle: a1218, walk: a1219},
{"id": "pokemon:heatran:shiny", "dexId": 485, "name": "heatran", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1220, "walk": a1221}, idle: a1220, walk: a1221},
{"id": "pokemon:heracross_female:default", "dexId": 214, "name": "heracross_female", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1222, "walk": a1223}, idle: a1222, walk: a1223},
{"id": "pokemon:heracross_female:shiny", "dexId": 214, "name": "heracross_female", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1224, "walk": a1225}, idle: a1224, walk: a1225},
{"id": "pokemon:heracross_male:default", "dexId": 214, "name": "heracross_male", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1226, "walk": a1227}, idle: a1226, walk: a1227},
{"id": "pokemon:heracross_male:shiny", "dexId": 214, "name": "heracross_male", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1228, "walk": a1229}, idle: a1228, walk: a1229},
{"id": "pokemon:herdier:default", "dexId": 507, "name": "herdier", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1230, "walk": a1231}, idle: a1230, walk: a1231},
{"id": "pokemon:hippopotas_female:default", "dexId": 449, "name": "hippopotas_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1232, "walk": a1233}, idle: a1232, walk: a1233},
{"id": "pokemon:hippopotas_female:shiny", "dexId": 449, "name": "hippopotas_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1234, "walk": a1235}, idle: a1234, walk: a1235},
{"id": "pokemon:hippopotas_male:default", "dexId": 449, "name": "hippopotas_male", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1236, "walk": a1237}, idle: a1236, walk: a1237},
{"id": "pokemon:hippopotas_male:shiny", "dexId": 449, "name": "hippopotas_male", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1238, "walk": a1239}, idle: a1238, walk: a1239},
{"id": "pokemon:hippowdon_female:default", "dexId": 450, "name": "hippowdon_female", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1240, "walk": a1241}, idle: a1240, walk: a1241},
{"id": "pokemon:hippowdon_female:shiny", "dexId": 450, "name": "hippowdon_female", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1242, "walk": a1243}, idle: a1242, walk: a1243},
{"id": "pokemon:hippowdon_male:default", "dexId": 450, "name": "hippowdon_male", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1244, "walk": a1245}, idle: a1244, walk: a1245},
{"id": "pokemon:hippowdon_male:shiny", "dexId": 450, "name": "hippowdon_male", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1246, "walk": a1247}, idle: a1246, walk: a1247},
{"id": "pokemon:hitmonchan:default", "dexId": 107, "name": "hitmonchan", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1248, "walk": a1249}, idle: a1248, walk: a1249},
{"id": "pokemon:hitmonchan:shiny", "dexId": 107, "name": "hitmonchan", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1250, "walk": a1251}, idle: a1250, walk: a1251},
{"id": "pokemon:hitmonlee:default", "dexId": 106, "name": "hitmonlee", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1252, "walk": a1253}, idle: a1252, walk: a1253},
{"id": "pokemon:hitmonlee:shiny", "dexId": 106, "name": "hitmonlee", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1254, "walk": a1255}, idle: a1254, walk: a1255},
{"id": "pokemon:hitmontop:default", "dexId": 237, "name": "hitmontop", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1256, "walk": a1257}, idle: a1256, walk: a1257},
{"id": "pokemon:hitmontop:shiny", "dexId": 237, "name": "hitmontop", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1258, "walk": a1259}, idle: a1258, walk: a1259},
{"id": "pokemon:honchkrow:default", "dexId": 430, "name": "honchkrow", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1260, "walk": a1261}, idle: a1260, walk: a1261},
{"id": "pokemon:honchkrow:shiny", "dexId": 430, "name": "honchkrow", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1262, "walk": a1263}, idle: a1262, walk: a1263},
{"id": "pokemon:hooh:default", "dexId": 250, "name": "hooh", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1264, "walk": a1265}, idle: a1264, walk: a1265},
{"id": "pokemon:hooh:shiny", "dexId": 250, "name": "hooh", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1266, "walk": a1267}, idle: a1266, walk: a1267},
{"id": "pokemon:hoothoot:default", "dexId": 163, "name": "hoothoot", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1268, "walk": a1269}, idle: a1268, walk: a1269},
{"id": "pokemon:hoothoot:shiny", "dexId": 163, "name": "hoothoot", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1270, "walk": a1271}, idle: a1270, walk: a1271},
{"id": "pokemon:hoppip:default", "dexId": 187, "name": "hoppip", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1272, "walk": a1273}, idle: a1272, walk: a1273},
{"id": "pokemon:hoppip:shiny", "dexId": 187, "name": "hoppip", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1274, "walk": a1275}, idle: a1274, walk: a1275},
{"id": "pokemon:horsea:default", "dexId": 116, "name": "horsea", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1276, "walk": a1277}, idle: a1276, walk: a1277},
{"id": "pokemon:horsea:shiny", "dexId": 116, "name": "horsea", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1278, "walk": a1279}, idle: a1278, walk: a1279},
{"id": "pokemon:houndoom:default", "dexId": 229, "name": "houndoom", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1280, "walk": a1281}, idle: a1280, walk: a1281},
{"id": "pokemon:houndoom:shiny", "dexId": 229, "name": "houndoom", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1282, "walk": a1283}, idle: a1282, walk: a1283},
{"id": "pokemon:houndour:default", "dexId": 228, "name": "houndour", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1284, "walk": a1285}, idle: a1284, walk: a1285},
{"id": "pokemon:houndour:shiny", "dexId": 228, "name": "houndour", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1286, "walk": a1287}, idle: a1286, walk: a1287},
{"id": "pokemon:huntail:default", "dexId": 367, "name": "huntail", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1288, "walk": a1289}, idle: a1288, walk: a1289},
{"id": "pokemon:huntail:shiny", "dexId": 367, "name": "huntail", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1290, "walk": a1291}, idle: a1290, walk: a1291},
{"id": "pokemon:hypno:default", "dexId": 97, "name": "hypno", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1292, "walk": a1293}, idle: a1292, walk: a1293},
{"id": "pokemon:hypno:shiny", "dexId": 97, "name": "hypno", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1294, "walk": a1295}, idle: a1294, walk: a1295},
{"id": "pokemon:igglybuff:default", "dexId": 174, "name": "igglybuff", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1296, "walk": a1297}, idle: a1296, walk: a1297},
{"id": "pokemon:igglybuff:shiny", "dexId": 174, "name": "igglybuff", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1298, "walk": a1299}, idle: a1298, walk: a1299},
{"id": "pokemon:illumise:default", "dexId": 314, "name": "illumise", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1300, "walk": a1301}, idle: a1300, walk: a1301},
{"id": "pokemon:illumise:shiny", "dexId": 314, "name": "illumise", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1302, "walk": a1303}, idle: a1302, walk: a1303},
{"id": "pokemon:infernape:default", "dexId": 392, "name": "infernape", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1304, "walk": a1305}, idle: a1304, walk: a1305},
{"id": "pokemon:infernape:shiny", "dexId": 392, "name": "infernape", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1306, "walk": a1307}, idle: a1306, walk: a1307},
{"id": "pokemon:ivysaur:default", "dexId": 2, "name": "ivysaur", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1308, "walk": a1309}, idle: a1308, walk: a1309},
{"id": "pokemon:ivysaur:shiny", "dexId": 2, "name": "ivysaur", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1310, "walk": a1311}, idle: a1310, walk: a1311},
{"id": "pokemon:jigglypuff:default", "dexId": 39, "name": "jigglypuff", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1312, "walk": a1313}, idle: a1312, walk: a1313},
{"id": "pokemon:jigglypuff:shiny", "dexId": 39, "name": "jigglypuff", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1314, "walk": a1315}, idle: a1314, walk: a1315},
{"id": "pokemon:jirachi:default", "dexId": 385, "name": "jirachi", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1316, "walk": a1317}, idle: a1316, walk: a1317},
{"id": "pokemon:jirachi:shiny", "dexId": 385, "name": "jirachi", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1318, "walk": a1319}, idle: a1318, walk: a1319},
{"id": "pokemon:jolteon:default", "dexId": 135, "name": "jolteon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1320, "walk": a1321}, idle: a1320, walk: a1321},
{"id": "pokemon:jolteon:shiny", "dexId": 135, "name": "jolteon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1322, "walk": a1323}, idle: a1322, walk: a1323},
{"id": "pokemon:jumpluff:default", "dexId": 189, "name": "jumpluff", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1324, "walk": a1325}, idle: a1324, walk: a1325},
{"id": "pokemon:jumpluff:shiny", "dexId": 189, "name": "jumpluff", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1326, "walk": a1327}, idle: a1326, walk: a1327},
{"id": "pokemon:jynx:default", "dexId": 124, "name": "jynx", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1328, "walk": a1329}, idle: a1328, walk: a1329},
{"id": "pokemon:jynx:shiny", "dexId": 124, "name": "jynx", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1330, "walk": a1331}, idle: a1330, walk: a1331},
{"id": "pokemon:kabuto:default", "dexId": 140, "name": "kabuto", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1332, "walk": a1333}, idle: a1332, walk: a1333},
{"id": "pokemon:kabuto:shiny", "dexId": 140, "name": "kabuto", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1334, "walk": a1335}, idle: a1334, walk: a1335},
{"id": "pokemon:kabutops:default", "dexId": 141, "name": "kabutops", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1336, "walk": a1337}, idle: a1336, walk: a1337},
{"id": "pokemon:kabutops:shiny", "dexId": 141, "name": "kabutops", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1338, "walk": a1339}, idle: a1338, walk: a1339},
{"id": "pokemon:kadabra:default", "dexId": 64, "name": "kadabra", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1340, "walk": a1341}, idle: a1340, walk: a1341},
{"id": "pokemon:kadabra:shiny", "dexId": 64, "name": "kadabra", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1342, "walk": a1343}, idle: a1342, walk: a1343},
{"id": "pokemon:kakuna:default", "dexId": 14, "name": "kakuna", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1344, "walk": a1345}, idle: a1344, walk: a1345},
{"id": "pokemon:kakuna:shiny", "dexId": 14, "name": "kakuna", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1346, "walk": a1347}, idle: a1346, walk: a1347},
{"id": "pokemon:kangaskhan:default", "dexId": 115, "name": "kangaskhan", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1348, "walk": a1349}, idle: a1348, walk: a1349},
{"id": "pokemon:kangaskhan:shiny", "dexId": 115, "name": "kangaskhan", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1350, "walk": a1351}, idle: a1350, walk: a1351},
{"id": "pokemon:karrablast:default", "dexId": 588, "name": "karrablast", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1352, "walk": a1353}, idle: a1352, walk: a1353},
{"id": "pokemon:kecleon:default", "dexId": 352, "name": "kecleon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1354, "walk": a1355}, idle: a1354, walk: a1355},
{"id": "pokemon:kecleon:shiny", "dexId": 352, "name": "kecleon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1356, "walk": a1357}, idle: a1356, walk: a1357},
{"id": "pokemon:keldeo:default", "dexId": 647, "name": "keldeo", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1358, "walk": a1359}, idle: a1358, walk: a1359},
{"id": "pokemon:kingdra:default", "dexId": 230, "name": "kingdra", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1360, "walk": a1361}, idle: a1360, walk: a1361},
{"id": "pokemon:kingdra:shiny", "dexId": 230, "name": "kingdra", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1362, "walk": a1363}, idle: a1362, walk: a1363},
{"id": "pokemon:kingler:default", "dexId": 99, "name": "kingler", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1364, "walk": a1365}, idle: a1364, walk: a1365},
{"id": "pokemon:kingler:shiny", "dexId": 99, "name": "kingler", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1366, "walk": a1367}, idle: a1366, walk: a1367},
{"id": "pokemon:kirlia:default", "dexId": 281, "name": "kirlia", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1368, "walk": a1369}, idle: a1368, walk: a1369},
{"id": "pokemon:kirlia:shiny", "dexId": 281, "name": "kirlia", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1370, "walk": a1371}, idle: a1370, walk: a1371},
{"id": "pokemon:klang:default", "dexId": 600, "name": "klang", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1372, "walk": a1373, "walk_left": a1374}, idle: a1372, walk: a1373},
{"id": "pokemon:koffing:default", "dexId": 109, "name": "koffing", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1375, "walk": a1376}, idle: a1375, walk: a1376},
{"id": "pokemon:koffing:shiny", "dexId": 109, "name": "koffing", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1377, "walk": a1378}, idle: a1377, walk: a1378},
{"id": "pokemon:krabby:default", "dexId": 98, "name": "krabby", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1379, "walk": a1380}, idle: a1379, walk: a1380},
{"id": "pokemon:krabby:shiny", "dexId": 98, "name": "krabby", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1381, "walk": a1382}, idle: a1381, walk: a1382},
{"id": "pokemon:kricketot:default", "dexId": 401, "name": "kricketot", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1383, "walk": a1384, "walk_left": a1385}, idle: a1383, walk: a1384},
{"id": "pokemon:kricketot:shiny", "dexId": 401, "name": "kricketot", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1386, "walk": a1387, "walk_left": a1388}, idle: a1386, walk: a1387},
{"id": "pokemon:kricketune:default", "dexId": 402, "name": "kricketune", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1389, "walk": a1390, "walk_left": a1391}, idle: a1389, walk: a1390},
{"id": "pokemon:kricketune:shiny", "dexId": 402, "name": "kricketune", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1392, "walk": a1393, "walk_left": a1394}, idle: a1392, walk: a1393},
{"id": "pokemon:krokorok:default", "dexId": 552, "name": "krokorok", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1395, "walk": a1396}, idle: a1395, walk: a1396},
{"id": "pokemon:krookodile:default", "dexId": 553, "name": "krookodile", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1397, "walk": a1398}, idle: a1397, walk: a1398},
{"id": "pokemon:kyogre:default", "dexId": 382, "name": "kyogre", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1399, "walk": a1400}, idle: a1399, walk: a1400},
{"id": "pokemon:kyogre:shiny", "dexId": 382, "name": "kyogre", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1401, "walk": a1402}, idle: a1401, walk: a1402},
{"id": "pokemon:lairon:default", "dexId": 305, "name": "lairon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1403, "walk": a1404}, idle: a1403, walk: a1404},
{"id": "pokemon:lairon:shiny", "dexId": 305, "name": "lairon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1405, "walk": a1406}, idle: a1405, walk: a1406},
{"id": "pokemon:lanturn:default", "dexId": 171, "name": "lanturn", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1407, "walk": a1408}, idle: a1407, walk: a1408},
{"id": "pokemon:lanturn:shiny", "dexId": 171, "name": "lanturn", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1409, "walk": a1410}, idle: a1409, walk: a1410},
{"id": "pokemon:lapras:default", "dexId": 131, "name": "lapras", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1411, "walk": a1412}, idle: a1411, walk: a1412},
{"id": "pokemon:lapras:shiny", "dexId": 131, "name": "lapras", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1413, "walk": a1414}, idle: a1413, walk: a1414},
{"id": "pokemon:larvitar:default", "dexId": 246, "name": "larvitar", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1415, "walk": a1416}, idle: a1415, walk: a1416},
{"id": "pokemon:larvitar:shiny", "dexId": 246, "name": "larvitar", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1417, "walk": a1418}, idle: a1417, walk: a1418},
{"id": "pokemon:latias:default", "dexId": 380, "name": "latias", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1419, "walk": a1420}, idle: a1419, walk: a1420},
{"id": "pokemon:latias:shiny", "dexId": 380, "name": "latias", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1421, "walk": a1422}, idle: a1421, walk: a1422},
{"id": "pokemon:latios:default", "dexId": 381, "name": "latios", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1423, "walk": a1424}, idle: a1423, walk: a1424},
{"id": "pokemon:latios:shiny", "dexId": 381, "name": "latios", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1425, "walk": a1426}, idle: a1425, walk: a1426},
{"id": "pokemon:leafeon:default", "dexId": 470, "name": "leafeon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1427, "walk": a1428}, idle: a1427, walk: a1428},
{"id": "pokemon:leafeon:shiny", "dexId": 470, "name": "leafeon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1429, "walk": a1430}, idle: a1429, walk: a1430},
{"id": "pokemon:leavanny:default", "dexId": 542, "name": "leavanny", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1431, "walk": a1432}, idle: a1431, walk: a1432},
{"id": "pokemon:ledian:default", "dexId": 166, "name": "ledian", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1433, "walk": a1434}, idle: a1433, walk: a1434},
{"id": "pokemon:ledian:shiny", "dexId": 166, "name": "ledian", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1435, "walk": a1436}, idle: a1435, walk: a1436},
{"id": "pokemon:ledyba:default", "dexId": 165, "name": "ledyba", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1437, "walk": a1438}, idle: a1437, walk: a1438},
{"id": "pokemon:ledyba:shiny", "dexId": 165, "name": "ledyba", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1439, "walk": a1440}, idle: a1439, walk: a1440},
{"id": "pokemon:lickilicky:default", "dexId": 463, "name": "lickilicky", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1441, "walk": a1442}, idle: a1441, walk: a1442},
{"id": "pokemon:lickilicky:shiny", "dexId": 463, "name": "lickilicky", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1443, "walk": a1444}, idle: a1443, walk: a1444},
{"id": "pokemon:lickitung:default", "dexId": 108, "name": "lickitung", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1445, "walk": a1446}, idle: a1445, walk: a1446},
{"id": "pokemon:lickitung:shiny", "dexId": 108, "name": "lickitung", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1447, "walk": a1448}, idle: a1447, walk: a1448},
{"id": "pokemon:liepard:default", "dexId": 510, "name": "liepard", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1449, "walk": a1450}, idle: a1449, walk: a1450},
{"id": "pokemon:lileep:default", "dexId": 345, "name": "lileep", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1451, "walk": a1452}, idle: a1451, walk: a1452},
{"id": "pokemon:lileep:shiny", "dexId": 345, "name": "lileep", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1453, "walk": a1454}, idle: a1453, walk: a1454},
{"id": "pokemon:linoone:default", "dexId": 264, "name": "linoone", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1455, "walk": a1456}, idle: a1455, walk: a1456},
{"id": "pokemon:linoone:shiny", "dexId": 264, "name": "linoone", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1457, "walk": a1458}, idle: a1457, walk: a1458},
{"id": "pokemon:litwick:default", "dexId": 607, "name": "litwick", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1459, "walk": a1460, "walk_left": a1461}, idle: a1459, walk: a1460},
{"id": "pokemon:lombre:default", "dexId": 271, "name": "lombre", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1462, "walk": a1463}, idle: a1462, walk: a1463},
{"id": "pokemon:lombre:shiny", "dexId": 271, "name": "lombre", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1464, "walk": a1465}, idle: a1464, walk: a1465},
{"id": "pokemon:lopunny:default", "dexId": 428, "name": "lopunny", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1466, "walk": a1467}, idle: a1466, walk: a1467},
{"id": "pokemon:lopunny:shiny", "dexId": 428, "name": "lopunny", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1468, "walk": a1469}, idle: a1468, walk: a1469},
{"id": "pokemon:lotad:default", "dexId": 270, "name": "lotad", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1470, "walk": a1471}, idle: a1470, walk: a1471},
{"id": "pokemon:lotad:shiny", "dexId": 270, "name": "lotad", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1472, "walk": a1473}, idle: a1472, walk: a1473},
{"id": "pokemon:loudred:default", "dexId": 294, "name": "loudred", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1474, "walk": a1475}, idle: a1474, walk: a1475},
{"id": "pokemon:loudred:shiny", "dexId": 294, "name": "loudred", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1476, "walk": a1477}, idle: a1476, walk: a1477},
{"id": "pokemon:lucario:default", "dexId": 448, "name": "lucario", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1478, "walk": a1479}, idle: a1478, walk: a1479},
{"id": "pokemon:lucario:shiny", "dexId": 448, "name": "lucario", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1480, "walk": a1481}, idle: a1480, walk: a1481},
{"id": "pokemon:ludicolo:default", "dexId": 272, "name": "ludicolo", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1482, "walk": a1483}, idle: a1482, walk: a1483},
{"id": "pokemon:ludicolo:shiny", "dexId": 272, "name": "ludicolo", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1484, "walk": a1485}, idle: a1484, walk: a1485},
{"id": "pokemon:lugia:default", "dexId": 249, "name": "lugia", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1486, "walk": a1487}, idle: a1486, walk: a1487},
{"id": "pokemon:lugia:shiny", "dexId": 249, "name": "lugia", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1488, "walk": a1489}, idle: a1488, walk: a1489},
{"id": "pokemon:lumineon:default", "dexId": 457, "name": "lumineon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1490, "walk": a1491}, idle: a1490, walk: a1491},
{"id": "pokemon:lumineon:shiny", "dexId": 457, "name": "lumineon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1492, "walk": a1493}, idle: a1492, walk: a1493},
{"id": "pokemon:lunatone:default", "dexId": 337, "name": "lunatone", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1494, "walk": a1495}, idle: a1494, walk: a1495},
{"id": "pokemon:lunatone:shiny", "dexId": 337, "name": "lunatone", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1496, "walk": a1497}, idle: a1496, walk: a1497},
{"id": "pokemon:luvdisc:default", "dexId": 370, "name": "luvdisc", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1498, "walk": a1499}, idle: a1498, walk: a1499},
{"id": "pokemon:luvdisc:shiny", "dexId": 370, "name": "luvdisc", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1500, "walk": a1501}, idle: a1500, walk: a1501},
{"id": "pokemon:luxio:default", "dexId": 404, "name": "luxio", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1502, "walk": a1503}, idle: a1502, walk: a1503},
{"id": "pokemon:luxio:shiny", "dexId": 404, "name": "luxio", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1504, "walk": a1505}, idle: a1504, walk: a1505},
{"id": "pokemon:luxray:default", "dexId": 405, "name": "luxray", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1506, "walk": a1507}, idle: a1506, walk: a1507},
{"id": "pokemon:luxray:shiny", "dexId": 405, "name": "luxray", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1508, "walk": a1509}, idle: a1508, walk: a1509},
{"id": "pokemon:machamp:default", "dexId": 68, "name": "machamp", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1510, "walk": a1511}, idle: a1510, walk: a1511},
{"id": "pokemon:machamp:shiny", "dexId": 68, "name": "machamp", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1512, "walk": a1513}, idle: a1512, walk: a1513},
{"id": "pokemon:machoke:default", "dexId": 67, "name": "machoke", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1514, "walk": a1515}, idle: a1514, walk: a1515},
{"id": "pokemon:machoke:shiny", "dexId": 67, "name": "machoke", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1516, "walk": a1517}, idle: a1516, walk: a1517},
{"id": "pokemon:machop:default", "dexId": 66, "name": "machop", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1518, "walk": a1519}, idle: a1518, walk: a1519},
{"id": "pokemon:machop:shiny", "dexId": 66, "name": "machop", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1520, "walk": a1521}, idle: a1520, walk: a1521},
{"id": "pokemon:magby:default", "dexId": 240, "name": "magby", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1522, "walk": a1523}, idle: a1522, walk: a1523},
{"id": "pokemon:magby:shiny", "dexId": 240, "name": "magby", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1524, "walk": a1525}, idle: a1524, walk: a1525},
{"id": "pokemon:magcargo:default", "dexId": 219, "name": "magcargo", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1526, "walk": a1527}, idle: a1526, walk: a1527},
{"id": "pokemon:magcargo:shiny", "dexId": 219, "name": "magcargo", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1528, "walk": a1529}, idle: a1528, walk: a1529},
{"id": "pokemon:magikarp:default", "dexId": 129, "name": "magikarp", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1530, "walk": a1531}, idle: a1530, walk: a1531},
{"id": "pokemon:magikarp:shiny", "dexId": 129, "name": "magikarp", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1532, "walk": a1533}, idle: a1532, walk: a1533},
{"id": "pokemon:magmar:default", "dexId": 126, "name": "magmar", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1534, "walk": a1535}, idle: a1534, walk: a1535},
{"id": "pokemon:magmar:shiny", "dexId": 126, "name": "magmar", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1536, "walk": a1537}, idle: a1536, walk: a1537},
{"id": "pokemon:magmortar:default", "dexId": 467, "name": "magmortar", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1538, "walk": a1539}, idle: a1538, walk: a1539},
{"id": "pokemon:magmortar:shiny", "dexId": 467, "name": "magmortar", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1540, "walk": a1541}, idle: a1540, walk: a1541},
{"id": "pokemon:magnemite:default", "dexId": 81, "name": "magnemite", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1542, "walk": a1543}, idle: a1542, walk: a1543},
{"id": "pokemon:magnemite:shiny", "dexId": 81, "name": "magnemite", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1544, "walk": a1545}, idle: a1544, walk: a1545},
{"id": "pokemon:magneton:default", "dexId": 82, "name": "magneton", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1546, "walk": a1547}, idle: a1546, walk: a1547},
{"id": "pokemon:magneton:shiny", "dexId": 82, "name": "magneton", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1548, "walk": a1549}, idle: a1548, walk: a1549},
{"id": "pokemon:magnezone:default", "dexId": 462, "name": "magnezone", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1550, "walk": a1551}, idle: a1550, walk: a1551},
{"id": "pokemon:magnezone:shiny", "dexId": 462, "name": "magnezone", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1552, "walk": a1553}, idle: a1552, walk: a1553},
{"id": "pokemon:makuhita:default", "dexId": 296, "name": "makuhita", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1554, "walk": a1555}, idle: a1554, walk: a1555},
{"id": "pokemon:makuhita:shiny", "dexId": 296, "name": "makuhita", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1556, "walk": a1557}, idle: a1556, walk: a1557},
{"id": "pokemon:mamoswine:default", "dexId": 473, "name": "mamoswine", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1558, "walk": a1559}, idle: a1558, walk: a1559},
{"id": "pokemon:mamoswine:shiny", "dexId": 473, "name": "mamoswine", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1560, "walk": a1561}, idle: a1560, walk: a1561},
{"id": "pokemon:manaphy:default", "dexId": 490, "name": "manaphy", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1562, "walk": a1563}, idle: a1562, walk: a1563},
{"id": "pokemon:manaphy:shiny", "dexId": 490, "name": "manaphy", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1564, "walk": a1565}, idle: a1564, walk: a1565},
{"id": "pokemon:mandibuzz:default", "dexId": 630, "name": "mandibuzz", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1566, "walk": a1567}, idle: a1566, walk: a1567},
{"id": "pokemon:manectric:default", "dexId": 310, "name": "manectric", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1568, "walk": a1569}, idle: a1568, walk: a1569},
{"id": "pokemon:manectric:shiny", "dexId": 310, "name": "manectric", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1570, "walk": a1571}, idle: a1570, walk: a1571},
{"id": "pokemon:mankey:default", "dexId": 56, "name": "mankey", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1572, "walk": a1573}, idle: a1572, walk: a1573},
{"id": "pokemon:mankey:shiny", "dexId": 56, "name": "mankey", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1574, "walk": a1575}, idle: a1574, walk: a1575},
{"id": "pokemon:mantine:default", "dexId": 226, "name": "mantine", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1576, "walk": a1577}, idle: a1576, walk: a1577},
{"id": "pokemon:mantine:shiny", "dexId": 226, "name": "mantine", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1578, "walk": a1579}, idle: a1578, walk: a1579},
{"id": "pokemon:mantyke:default", "dexId": 458, "name": "mantyke", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1580, "walk": a1581}, idle: a1580, walk: a1581},
{"id": "pokemon:mantyke:shiny", "dexId": 458, "name": "mantyke", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1582, "walk": a1583}, idle: a1582, walk: a1583},
{"id": "pokemon:maractus:default", "dexId": 556, "name": "maractus", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1584, "walk": a1585}, idle: a1584, walk: a1585},
{"id": "pokemon:mareep:default", "dexId": 179, "name": "mareep", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1586, "walk": a1587}, idle: a1586, walk: a1587},
{"id": "pokemon:mareep:shiny", "dexId": 179, "name": "mareep", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1588, "walk": a1589}, idle: a1588, walk: a1589},
{"id": "pokemon:marill:default", "dexId": 183, "name": "marill", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1590, "walk": a1591}, idle: a1590, walk: a1591},
{"id": "pokemon:marill:shiny", "dexId": 183, "name": "marill", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1592, "walk": a1593}, idle: a1592, walk: a1593},
{"id": "pokemon:marowak:default", "dexId": 105, "name": "marowak", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1594, "walk": a1595}, idle: a1594, walk: a1595},
{"id": "pokemon:marowak:shiny", "dexId": 105, "name": "marowak", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1596, "walk": a1597}, idle: a1596, walk: a1597},
{"id": "pokemon:marshtomp:default", "dexId": 259, "name": "marshtomp", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1598, "walk": a1599}, idle: a1598, walk: a1599},
{"id": "pokemon:marshtomp:shiny", "dexId": 259, "name": "marshtomp", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1600, "walk": a1601}, idle: a1600, walk: a1601},
{"id": "pokemon:masquerain:default", "dexId": 284, "name": "masquerain", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1602, "walk": a1603}, idle: a1602, walk: a1603},
{"id": "pokemon:masquerain:shiny", "dexId": 284, "name": "masquerain", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1604, "walk": a1605}, idle: a1604, walk: a1605},
{"id": "pokemon:mawile:default", "dexId": 303, "name": "mawile", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1606, "walk": a1607}, idle: a1606, walk: a1607},
{"id": "pokemon:mawile:shiny", "dexId": 303, "name": "mawile", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1608, "walk": a1609}, idle: a1608, walk: a1609},
{"id": "pokemon:medicham:default", "dexId": 308, "name": "medicham", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1610, "walk": a1611}, idle: a1610, walk: a1611},
{"id": "pokemon:medicham:shiny", "dexId": 308, "name": "medicham", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1612, "walk": a1613}, idle: a1612, walk: a1613},
{"id": "pokemon:meditite:default", "dexId": 307, "name": "meditite", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1614, "walk": a1615}, idle: a1614, walk: a1615},
{"id": "pokemon:meditite:shiny", "dexId": 307, "name": "meditite", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1616, "walk": a1617}, idle: a1616, walk: a1617},
{"id": "pokemon:meganium:default", "dexId": 154, "name": "meganium", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1618, "walk": a1619}, idle: a1618, walk: a1619},
{"id": "pokemon:meganium:shiny", "dexId": 154, "name": "meganium", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1620, "walk": a1621}, idle: a1620, walk: a1621},
{"id": "pokemon:meganium_female:default", "dexId": 154, "name": "meganium_female", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1622, "walk": a1623}, idle: a1622, walk: a1623},
{"id": "pokemon:meganium_female:shiny", "dexId": 154, "name": "meganium_female", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1624, "walk": a1625}, idle: a1624, walk: a1625},
{"id": "pokemon:meloetta:default", "dexId": 648, "name": "meloetta", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1626, "walk": a1627, "walk_left": a1628}, idle: a1626, walk: a1627},
{"id": "pokemon:meowth:default", "dexId": 52, "name": "meowth", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1629, "walk": a1630}, idle: a1629, walk: a1630},
{"id": "pokemon:meowth:shiny", "dexId": 52, "name": "meowth", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1631, "walk": a1632}, idle: a1631, walk: a1632},
{"id": "pokemon:mesprit:default", "dexId": 481, "name": "mesprit", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1633, "walk": a1634}, idle: a1633, walk: a1634},
{"id": "pokemon:mesprit:shiny", "dexId": 481, "name": "mesprit", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1635, "walk": a1636}, idle: a1635, walk: a1636},
{"id": "pokemon:metagross:default", "dexId": 376, "name": "metagross", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1637, "walk": a1638}, idle: a1637, walk: a1638},
{"id": "pokemon:metagross:shiny", "dexId": 376, "name": "metagross", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1639, "walk": a1640}, idle: a1639, walk: a1640},
{"id": "pokemon:metang:default", "dexId": 375, "name": "metang", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1641, "walk": a1642}, idle: a1641, walk: a1642},
{"id": "pokemon:metang:shiny", "dexId": 375, "name": "metang", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1643, "walk": a1644}, idle: a1643, walk: a1644},
{"id": "pokemon:metapod:default", "dexId": 11, "name": "metapod", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1645, "walk": a1646}, idle: a1645, walk: a1646},
{"id": "pokemon:metapod:shiny", "dexId": 11, "name": "metapod", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1647, "walk": a1648}, idle: a1647, walk: a1648},
{"id": "pokemon:mew:default", "dexId": 151, "name": "mew", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1649, "walk": a1650}, idle: a1649, walk: a1650},
{"id": "pokemon:mew:shiny", "dexId": 151, "name": "mew", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1651, "walk": a1652}, idle: a1651, walk: a1652},
{"id": "pokemon:mewtwo:default", "dexId": 150, "name": "mewtwo", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1653, "walk": a1654}, idle: a1653, walk: a1654},
{"id": "pokemon:mewtwo:shiny", "dexId": 150, "name": "mewtwo", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1655, "walk": a1656}, idle: a1655, walk: a1656},
{"id": "pokemon:mienfo:default", "dexId": 619, "name": "mienfo", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1657, "walk": a1658}, idle: a1657, walk: a1658},
{"id": "pokemon:mightyena:default", "dexId": 262, "name": "mightyena", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1659, "walk": a1660}, idle: a1659, walk: a1660},
{"id": "pokemon:mightyena:shiny", "dexId": 262, "name": "mightyena", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1661, "walk": a1662}, idle: a1661, walk: a1662},
{"id": "pokemon:milotic:default", "dexId": 350, "name": "milotic", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1663, "walk": a1664}, idle: a1663, walk: a1664},
{"id": "pokemon:milotic:shiny", "dexId": 350, "name": "milotic", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1665, "walk": a1666}, idle: a1665, walk: a1666},
{"id": "pokemon:miltank:default", "dexId": 241, "name": "miltank", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1667, "walk": a1668}, idle: a1667, walk: a1668},
{"id": "pokemon:miltank:shiny", "dexId": 241, "name": "miltank", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1669, "walk": a1670}, idle: a1669, walk: a1670},
{"id": "pokemon:mimeJr:default", "dexId": 439, "name": "mimeJr", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1671, "walk": a1672}, idle: a1671, walk: a1672},
{"id": "pokemon:mimeJr:shiny", "dexId": 439, "name": "mimeJr", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1673, "walk": a1674}, idle: a1673, walk: a1674},
{"id": "pokemon:minccino:default", "dexId": 572, "name": "minccino", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1675, "walk": a1676}, idle: a1675, walk: a1676},
{"id": "pokemon:minun:default", "dexId": 312, "name": "minun", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1677, "walk": a1678}, idle: a1677, walk: a1678},
{"id": "pokemon:minun:shiny", "dexId": 312, "name": "minun", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1679, "walk": a1680}, idle: a1679, walk: a1680},
{"id": "pokemon:misdreavus:default", "dexId": 200, "name": "misdreavus", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1681, "walk": a1682}, idle: a1681, walk: a1682},
{"id": "pokemon:misdreavus:shiny", "dexId": 200, "name": "misdreavus", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1683, "walk": a1684}, idle: a1683, walk: a1684},
{"id": "pokemon:mismagius:default", "dexId": 429, "name": "mismagius", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1685, "walk": a1686}, idle: a1685, walk: a1686},
{"id": "pokemon:mismagius:shiny", "dexId": 429, "name": "mismagius", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1687, "walk": a1688}, idle: a1687, walk: a1688},
{"id": "pokemon:moltres:default", "dexId": 146, "name": "moltres", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1689, "walk": a1690}, idle: a1689, walk: a1690},
{"id": "pokemon:moltres:shiny", "dexId": 146, "name": "moltres", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1691, "walk": a1692}, idle: a1691, walk: a1692},
{"id": "pokemon:monferno:default", "dexId": 391, "name": "monferno", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1693, "walk": a1694}, idle: a1693, walk: a1694},
{"id": "pokemon:monferno:shiny", "dexId": 391, "name": "monferno", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1695, "walk": a1696}, idle: a1695, walk: a1696},
{"id": "pokemon:mothim:default", "dexId": 414, "name": "mothim", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1697, "walk": a1698}, idle: a1697, walk: a1698},
{"id": "pokemon:mothim:shiny", "dexId": 414, "name": "mothim", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1699, "walk": a1700}, idle: a1699, walk: a1700},
{"id": "pokemon:mrmime:default", "dexId": 122, "name": "mrmime", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1701, "walk": a1702}, idle: a1701, walk: a1702},
{"id": "pokemon:mrmime:shiny", "dexId": 122, "name": "mrmime", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1703, "walk": a1704}, idle: a1703, walk: a1704},
{"id": "pokemon:mudkip:default", "dexId": 258, "name": "mudkip", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1705, "walk": a1706}, idle: a1705, walk: a1706},
{"id": "pokemon:mudkip:shiny", "dexId": 258, "name": "mudkip", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1707, "walk": a1708}, idle: a1707, walk: a1708},
{"id": "pokemon:muk:default", "dexId": 89, "name": "muk", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1709, "walk": a1710}, idle: a1709, walk: a1710},
{"id": "pokemon:muk:shiny", "dexId": 89, "name": "muk", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1711, "walk": a1712}, idle: a1711, walk: a1712},
{"id": "pokemon:munchlax:default", "dexId": 446, "name": "munchlax", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1713, "walk": a1714}, idle: a1713, walk: a1714},
{"id": "pokemon:munchlax:shiny", "dexId": 446, "name": "munchlax", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1715, "walk": a1716}, idle: a1715, walk: a1716},
{"id": "pokemon:munna:default", "dexId": 517, "name": "munna", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1717, "walk": a1718}, idle: a1717, walk: a1718},
{"id": "pokemon:murkrow:default", "dexId": 198, "name": "murkrow", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1719, "walk": a1720}, idle: a1719, walk: a1720},
{"id": "pokemon:murkrow:shiny", "dexId": 198, "name": "murkrow", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1721, "walk": a1722}, idle: a1721, walk: a1722},
{"id": "pokemon:musharna:default", "dexId": 518, "name": "musharna", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1723, "walk": a1724}, idle: a1723, walk: a1724},
{"id": "pokemon:natu:default", "dexId": 177, "name": "natu", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1725, "walk": a1726}, idle: a1725, walk: a1726},
{"id": "pokemon:natu:shiny", "dexId": 177, "name": "natu", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1727, "walk": a1728}, idle: a1727, walk: a1728},
{"id": "pokemon:nidoking:default", "dexId": 34, "name": "nidoking", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1729, "walk": a1730}, idle: a1729, walk: a1730},
{"id": "pokemon:nidoking:shiny", "dexId": 34, "name": "nidoking", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1731, "walk": a1732}, idle: a1731, walk: a1732},
{"id": "pokemon:nidoqueen:default", "dexId": 31, "name": "nidoqueen", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1733, "walk": a1734}, idle: a1733, walk: a1734},
{"id": "pokemon:nidoqueen:shiny", "dexId": 31, "name": "nidoqueen", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1735, "walk": a1736}, idle: a1735, walk: a1736},
{"id": "pokemon:nidoran_female:default", "dexId": 29, "name": "nidoran_female", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1737, "walk": a1738}, idle: a1737, walk: a1738},
{"id": "pokemon:nidoran_female:shiny", "dexId": 29, "name": "nidoran_female", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1739, "walk": a1740}, idle: a1739, walk: a1740},
{"id": "pokemon:nidoran_male:default", "dexId": 32, "name": "nidoran_male", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1741, "walk": a1742}, idle: a1741, walk: a1742},
{"id": "pokemon:nidoran_male:shiny", "dexId": 32, "name": "nidoran_male", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1743, "walk": a1744}, idle: a1743, walk: a1744},
{"id": "pokemon:nidorina:default", "dexId": 30, "name": "nidorina", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1745, "walk": a1746}, idle: a1745, walk: a1746},
{"id": "pokemon:nidorina:shiny", "dexId": 30, "name": "nidorina", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1747, "walk": a1748}, idle: a1747, walk: a1748},
{"id": "pokemon:nidorino:default", "dexId": 33, "name": "nidorino", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1749, "walk": a1750}, idle: a1749, walk: a1750},
{"id": "pokemon:nidorino:shiny", "dexId": 33, "name": "nidorino", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1751, "walk": a1752}, idle: a1751, walk: a1752},
{"id": "pokemon:nincada:default", "dexId": 290, "name": "nincada", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1753, "walk": a1754}, idle: a1753, walk: a1754},
{"id": "pokemon:nincada:shiny", "dexId": 290, "name": "nincada", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1755, "walk": a1756}, idle: a1755, walk: a1756},
{"id": "pokemon:ninetales:default", "dexId": 38, "name": "ninetales", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1757, "walk": a1758}, idle: a1757, walk: a1758},
{"id": "pokemon:ninetales:shiny", "dexId": 38, "name": "ninetales", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1759, "walk": a1760}, idle: a1759, walk: a1760},
{"id": "pokemon:ninjask:default", "dexId": 291, "name": "ninjask", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1761, "walk": a1762}, idle: a1761, walk: a1762},
{"id": "pokemon:ninjask:shiny", "dexId": 291, "name": "ninjask", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1763, "walk": a1764}, idle: a1763, walk: a1764},
{"id": "pokemon:noctowl:default", "dexId": 164, "name": "noctowl", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1765, "walk": a1766}, idle: a1765, walk: a1766},
{"id": "pokemon:noctowl:shiny", "dexId": 164, "name": "noctowl", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1767, "walk": a1768}, idle: a1767, walk: a1768},
{"id": "pokemon:nosepass:default", "dexId": 299, "name": "nosepass", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1769, "walk": a1770}, idle: a1769, walk: a1770},
{"id": "pokemon:nosepass:shiny", "dexId": 299, "name": "nosepass", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1771, "walk": a1772}, idle: a1771, walk: a1772},
{"id": "pokemon:numel:default", "dexId": 322, "name": "numel", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1773, "walk": a1774}, idle: a1773, walk: a1774},
{"id": "pokemon:numel:shiny", "dexId": 322, "name": "numel", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1775, "walk": a1776}, idle: a1775, walk: a1776},
{"id": "pokemon:nuzleaf:default", "dexId": 274, "name": "nuzleaf", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1777, "walk": a1778}, idle: a1777, walk: a1778},
{"id": "pokemon:nuzleaf:shiny", "dexId": 274, "name": "nuzleaf", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1779, "walk": a1780}, idle: a1779, walk: a1780},
{"id": "pokemon:octillery:default", "dexId": 224, "name": "octillery", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1781, "walk": a1782}, idle: a1781, walk: a1782},
{"id": "pokemon:octillery:shiny", "dexId": 224, "name": "octillery", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1783, "walk": a1784}, idle: a1783, walk: a1784},
{"id": "pokemon:oddish:default", "dexId": 43, "name": "oddish", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1785, "walk": a1786}, idle: a1785, walk: a1786},
{"id": "pokemon:oddish:shiny", "dexId": 43, "name": "oddish", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1787, "walk": a1788}, idle: a1787, walk: a1788},
{"id": "pokemon:omanyte:default", "dexId": 138, "name": "omanyte", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1789, "walk": a1790}, idle: a1789, walk: a1790},
{"id": "pokemon:omanyte:shiny", "dexId": 138, "name": "omanyte", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1791, "walk": a1792}, idle: a1791, walk: a1792},
{"id": "pokemon:omastar:default", "dexId": 139, "name": "omastar", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1793, "walk": a1794}, idle: a1793, walk: a1794},
{"id": "pokemon:omastar:shiny", "dexId": 139, "name": "omastar", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1795, "walk": a1796}, idle: a1795, walk: a1796},
{"id": "pokemon:onix:default", "dexId": 95, "name": "onix", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1797, "walk": a1798}, idle: a1797, walk: a1798},
{"id": "pokemon:onix:shiny", "dexId": 95, "name": "onix", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1799, "walk": a1800}, idle: a1799, walk: a1800},
{"id": "pokemon:pachirisu:default", "dexId": 417, "name": "pachirisu", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1801, "walk": a1802}, idle: a1801, walk: a1802},
{"id": "pokemon:pachirisu:shiny", "dexId": 417, "name": "pachirisu", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1803, "walk": a1804}, idle: a1803, walk: a1804},
{"id": "pokemon:palkia:default", "dexId": 484, "name": "palkia", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1805, "walk": a1806}, idle: a1805, walk: a1806},
{"id": "pokemon:palkia:shiny", "dexId": 484, "name": "palkia", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1807, "walk": a1808}, idle: a1807, walk: a1808},
{"id": "pokemon:panpour:default", "dexId": 515, "name": "panpour", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1809, "walk": a1810}, idle: a1809, walk: a1810},
{"id": "pokemon:pansage:default", "dexId": 511, "name": "pansage", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1811, "walk": a1812}, idle: a1811, walk: a1812},
{"id": "pokemon:pansear:default", "dexId": 513, "name": "pansear", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1813, "walk": a1814}, idle: a1813, walk: a1814},
{"id": "pokemon:paras:default", "dexId": 46, "name": "paras", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1815, "walk": a1816}, idle: a1815, walk: a1816},
{"id": "pokemon:paras:shiny", "dexId": 46, "name": "paras", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1817, "walk": a1818}, idle: a1817, walk: a1818},
{"id": "pokemon:parasect:default", "dexId": 47, "name": "parasect", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1819, "walk": a1820}, idle: a1819, walk: a1820},
{"id": "pokemon:parasect:shiny", "dexId": 47, "name": "parasect", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1821, "walk": a1822}, idle: a1821, walk: a1822},
{"id": "pokemon:patrat:default", "dexId": 504, "name": "patrat", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1823, "walk": a1824}, idle: a1823, walk: a1824},
{"id": "pokemon:pawniard:default", "dexId": 624, "name": "pawniard", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1825, "walk": a1826}, idle: a1825, walk: a1826},
{"id": "pokemon:pelipper:default", "dexId": 279, "name": "pelipper", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1827, "walk": a1828}, idle: a1827, walk: a1828},
{"id": "pokemon:pelipper:shiny", "dexId": 279, "name": "pelipper", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1829, "walk": a1830}, idle: a1829, walk: a1830},
{"id": "pokemon:persian:default", "dexId": 53, "name": "persian", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1831, "walk": a1832}, idle: a1831, walk: a1832},
{"id": "pokemon:persian:shiny", "dexId": 53, "name": "persian", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1833, "walk": a1834}, idle: a1833, walk: a1834},
{"id": "pokemon:petilil:default", "dexId": 548, "name": "petilil", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1835, "walk": a1836}, idle: a1835, walk: a1836},
{"id": "pokemon:phanpy:default", "dexId": 231, "name": "phanpy", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1837, "walk": a1838}, idle: a1837, walk: a1838},
{"id": "pokemon:phanpy:shiny", "dexId": 231, "name": "phanpy", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1839, "walk": a1840}, idle: a1839, walk: a1840},
{"id": "pokemon:phione:default", "dexId": 489, "name": "phione", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1841, "walk": a1842}, idle: a1841, walk: a1842},
{"id": "pokemon:phione:shiny", "dexId": 489, "name": "phione", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1843, "walk": a1844}, idle: a1843, walk: a1844},
{"id": "pokemon:pichu:default", "dexId": 172, "name": "pichu", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1845, "walk": a1846}, idle: a1845, walk: a1846},
{"id": "pokemon:pichu:shiny", "dexId": 172, "name": "pichu", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1847, "walk": a1848}, idle: a1847, walk: a1848},
{"id": "pokemon:pichu_spiky_eared:default", "dexId": 172, "name": "pichu_spiky_eared", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1849, "walk": a1850, "walk_left": a1851}, idle: a1849, walk: a1850},
{"id": "pokemon:pichu_spiky_eared:shiny", "dexId": 172, "name": "pichu_spiky_eared", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1852, "walk": a1853, "walk_left": a1854}, idle: a1852, walk: a1853},
{"id": "pokemon:pidgeot:default", "dexId": 18, "name": "pidgeot", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1855, "walk": a1856}, idle: a1855, walk: a1856},
{"id": "pokemon:pidgeot:shiny", "dexId": 18, "name": "pidgeot", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1857, "walk": a1858}, idle: a1857, walk: a1858},
{"id": "pokemon:pidgeotto:default", "dexId": 17, "name": "pidgeotto", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1859, "walk": a1860}, idle: a1859, walk: a1860},
{"id": "pokemon:pidgeotto:shiny", "dexId": 17, "name": "pidgeotto", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1861, "walk": a1862}, idle: a1861, walk: a1862},
{"id": "pokemon:pidgey:default", "dexId": 16, "name": "pidgey", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1863, "walk": a1864}, idle: a1863, walk: a1864},
{"id": "pokemon:pidgey:shiny", "dexId": 16, "name": "pidgey", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1865, "walk": a1866}, idle: a1865, walk: a1866},
{"id": "pokemon:pidove:default", "dexId": 519, "name": "pidove", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a1867, "walk": a1868}, idle: a1867, walk: a1868},
{"id": "pokemon:pikachu:default", "dexId": 25, "name": "pikachu", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1869, "walk": a1870}, idle: a1869, walk: a1870},
{"id": "pokemon:pikachu:shiny", "dexId": 25, "name": "pikachu", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1871, "walk": a1872}, idle: a1871, walk: a1872},
{"id": "pokemon:pikachu_female:default", "dexId": 25, "name": "pikachu_female", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1873, "walk": a1874}, idle: a1873, walk: a1874},
{"id": "pokemon:pikachu_female:shiny", "dexId": 25, "name": "pikachu_female", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1875, "walk": a1876}, idle: a1875, walk: a1876},
{"id": "pokemon:piloswine:default", "dexId": 221, "name": "piloswine", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1877, "walk": a1878}, idle: a1877, walk: a1878},
{"id": "pokemon:piloswine:shiny", "dexId": 221, "name": "piloswine", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1879, "walk": a1880}, idle: a1879, walk: a1880},
{"id": "pokemon:pineco:default", "dexId": 204, "name": "pineco", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1881, "walk": a1882}, idle: a1881, walk: a1882},
{"id": "pokemon:pineco:shiny", "dexId": 204, "name": "pineco", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1883, "walk": a1884}, idle: a1883, walk: a1884},
{"id": "pokemon:pinsir:default", "dexId": 127, "name": "pinsir", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1885, "walk": a1886}, idle: a1885, walk: a1886},
{"id": "pokemon:pinsir:shiny", "dexId": 127, "name": "pinsir", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1887, "walk": a1888}, idle: a1887, walk: a1888},
{"id": "pokemon:piplup:default", "dexId": 393, "name": "piplup", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1889, "walk": a1890}, idle: a1889, walk: a1890},
{"id": "pokemon:piplup:shiny", "dexId": 393, "name": "piplup", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1891, "walk": a1892}, idle: a1891, walk: a1892},
{"id": "pokemon:plusle:default", "dexId": 311, "name": "plusle", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1893, "walk": a1894}, idle: a1893, walk: a1894},
{"id": "pokemon:plusle:shiny", "dexId": 311, "name": "plusle", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1895, "walk": a1896}, idle: a1895, walk: a1896},
{"id": "pokemon:politoed:default", "dexId": 186, "name": "politoed", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1897, "walk": a1898}, idle: a1897, walk: a1898},
{"id": "pokemon:politoed:shiny", "dexId": 186, "name": "politoed", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1899, "walk": a1900}, idle: a1899, walk: a1900},
{"id": "pokemon:poliwag:default", "dexId": 60, "name": "poliwag", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1901, "walk": a1902}, idle: a1901, walk: a1902},
{"id": "pokemon:poliwag:shiny", "dexId": 60, "name": "poliwag", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1903, "walk": a1904}, idle: a1903, walk: a1904},
{"id": "pokemon:poliwhirl:default", "dexId": 61, "name": "poliwhirl", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1905, "walk": a1906}, idle: a1905, walk: a1906},
{"id": "pokemon:poliwhirl:shiny", "dexId": 61, "name": "poliwhirl", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1907, "walk": a1908}, idle: a1907, walk: a1908},
{"id": "pokemon:poliwrath:default", "dexId": 62, "name": "poliwrath", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1909, "walk": a1910}, idle: a1909, walk: a1910},
{"id": "pokemon:poliwrath:shiny", "dexId": 62, "name": "poliwrath", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1911, "walk": a1912}, idle: a1911, walk: a1912},
{"id": "pokemon:ponyta:default", "dexId": 77, "name": "ponyta", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1913, "walk": a1914}, idle: a1913, walk: a1914},
{"id": "pokemon:ponyta:shiny", "dexId": 77, "name": "ponyta", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1915, "walk": a1916}, idle: a1915, walk: a1916},
{"id": "pokemon:poochyena:default", "dexId": 261, "name": "poochyena", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1917, "walk": a1918}, idle: a1917, walk: a1918},
{"id": "pokemon:poochyena:shiny", "dexId": 261, "name": "poochyena", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1919, "walk": a1920}, idle: a1919, walk: a1920},
{"id": "pokemon:porygon:default", "dexId": 137, "name": "porygon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1921, "walk": a1922}, idle: a1921, walk: a1922},
{"id": "pokemon:porygon:shiny", "dexId": 137, "name": "porygon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1923, "walk": a1924}, idle: a1923, walk: a1924},
{"id": "pokemon:porygon2:default", "dexId": 233, "name": "porygon2", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1925, "walk": a1926}, idle: a1925, walk: a1926},
{"id": "pokemon:porygon2:shiny", "dexId": 233, "name": "porygon2", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1927, "walk": a1928}, idle: a1927, walk: a1928},
{"id": "pokemon:porygonZ:default", "dexId": 474, "name": "porygonZ", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1929, "walk": a1930}, idle: a1929, walk: a1930},
{"id": "pokemon:porygonZ:shiny", "dexId": 474, "name": "porygonZ", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1931, "walk": a1932}, idle: a1931, walk: a1932},
{"id": "pokemon:primeape:default", "dexId": 57, "name": "primeape", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1933, "walk": a1934}, idle: a1933, walk: a1934},
{"id": "pokemon:primeape:shiny", "dexId": 57, "name": "primeape", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1935, "walk": a1936}, idle: a1935, walk: a1936},
{"id": "pokemon:prinplup:default", "dexId": 394, "name": "prinplup", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1937, "walk": a1938}, idle: a1937, walk: a1938},
{"id": "pokemon:prinplup:shiny", "dexId": 394, "name": "prinplup", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1939, "walk": a1940}, idle: a1939, walk: a1940},
{"id": "pokemon:probopass:default", "dexId": 476, "name": "probopass", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1941, "walk": a1942}, idle: a1941, walk: a1942},
{"id": "pokemon:probopass:shiny", "dexId": 476, "name": "probopass", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1943, "walk": a1944}, idle: a1943, walk: a1944},
{"id": "pokemon:psyduck:default", "dexId": 54, "name": "psyduck", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1945, "walk": a1946}, idle: a1945, walk: a1946},
{"id": "pokemon:psyduck:shiny", "dexId": 54, "name": "psyduck", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1947, "walk": a1948}, idle: a1947, walk: a1948},
{"id": "pokemon:pupitar:default", "dexId": 247, "name": "pupitar", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1949, "walk": a1950}, idle: a1949, walk: a1950},
{"id": "pokemon:pupitar:shiny", "dexId": 247, "name": "pupitar", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1951, "walk": a1952}, idle: a1951, walk: a1952},
{"id": "pokemon:purugly:default", "dexId": 432, "name": "purugly", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1953, "walk": a1954}, idle: a1953, walk: a1954},
{"id": "pokemon:purugly:shiny", "dexId": 432, "name": "purugly", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1955, "walk": a1956}, idle: a1955, walk: a1956},
{"id": "pokemon:quagsire:default", "dexId": 195, "name": "quagsire", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1957, "walk": a1958}, idle: a1957, walk: a1958},
{"id": "pokemon:quagsire:shiny", "dexId": 195, "name": "quagsire", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1959, "walk": a1960}, idle: a1959, walk: a1960},
{"id": "pokemon:quilava:default", "dexId": 156, "name": "quilava", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1961, "walk": a1962}, idle: a1961, walk: a1962},
{"id": "pokemon:quilava:shiny", "dexId": 156, "name": "quilava", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1963, "walk": a1964}, idle: a1963, walk: a1964},
{"id": "pokemon:qwilfish:default", "dexId": 211, "name": "qwilfish", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1965, "walk": a1966}, idle: a1965, walk: a1966},
{"id": "pokemon:qwilfish:shiny", "dexId": 211, "name": "qwilfish", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1967, "walk": a1968}, idle: a1967, walk: a1968},
{"id": "pokemon:raichu:default", "dexId": 26, "name": "raichu", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1969, "walk": a1970}, idle: a1969, walk: a1970},
{"id": "pokemon:raichu:shiny", "dexId": 26, "name": "raichu", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1971, "walk": a1972}, idle: a1971, walk: a1972},
{"id": "pokemon:raikou:default", "dexId": 243, "name": "raikou", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a1973, "walk": a1974}, idle: a1973, walk: a1974},
{"id": "pokemon:raikou:shiny", "dexId": 243, "name": "raikou", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a1975, "walk": a1976}, idle: a1975, walk: a1976},
{"id": "pokemon:ralts:default", "dexId": 280, "name": "ralts", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1977, "walk": a1978}, idle: a1977, walk: a1978},
{"id": "pokemon:ralts:shiny", "dexId": 280, "name": "ralts", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1979, "walk": a1980}, idle: a1979, walk: a1980},
{"id": "pokemon:rampardos:default", "dexId": 409, "name": "rampardos", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a1981, "walk": a1982}, idle: a1981, walk: a1982},
{"id": "pokemon:rampardos:shiny", "dexId": 409, "name": "rampardos", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a1983, "walk": a1984}, idle: a1983, walk: a1984},
{"id": "pokemon:rapidash:default", "dexId": 78, "name": "rapidash", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1985, "walk": a1986}, idle: a1985, walk: a1986},
{"id": "pokemon:rapidash:shiny", "dexId": 78, "name": "rapidash", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1987, "walk": a1988}, idle: a1987, walk: a1988},
{"id": "pokemon:raticate:default", "dexId": 20, "name": "raticate", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1989, "walk": a1990}, idle: a1989, walk: a1990},
{"id": "pokemon:raticate:shiny", "dexId": 20, "name": "raticate", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1991, "walk": a1992}, idle: a1991, walk: a1992},
{"id": "pokemon:rattata:default", "dexId": 19, "name": "rattata", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a1993, "walk": a1994}, idle: a1993, walk: a1994},
{"id": "pokemon:rattata:shiny", "dexId": 19, "name": "rattata", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a1995, "walk": a1996}, idle: a1995, walk: a1996},
{"id": "pokemon:rayquaza:default", "dexId": 384, "name": "rayquaza", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a1997, "walk": a1998}, idle: a1997, walk: a1998},
{"id": "pokemon:rayquaza:shiny", "dexId": 384, "name": "rayquaza", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a1999, "walk": a2000}, idle: a1999, walk: a2000},
{"id": "pokemon:regice:default", "dexId": 378, "name": "regice", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2001, "walk": a2002}, idle: a2001, walk: a2002},
{"id": "pokemon:regice:shiny", "dexId": 378, "name": "regice", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2003, "walk": a2004}, idle: a2003, walk: a2004},
{"id": "pokemon:regigigas:default", "dexId": 486, "name": "regigigas", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2005, "walk": a2006}, idle: a2005, walk: a2006},
{"id": "pokemon:regigigas:shiny", "dexId": 486, "name": "regigigas", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2007, "walk": a2008}, idle: a2007, walk: a2008},
{"id": "pokemon:regirock:default", "dexId": 377, "name": "regirock", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2009, "walk": a2010}, idle: a2009, walk: a2010},
{"id": "pokemon:regirock:shiny", "dexId": 377, "name": "regirock", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2011, "walk": a2012}, idle: a2011, walk: a2012},
{"id": "pokemon:registeel:default", "dexId": 379, "name": "registeel", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2013, "walk": a2014}, idle: a2013, walk: a2014},
{"id": "pokemon:registeel:shiny", "dexId": 379, "name": "registeel", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2015, "walk": a2016}, idle: a2015, walk: a2016},
{"id": "pokemon:relicanth:default", "dexId": 369, "name": "relicanth", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2017, "walk": a2018}, idle: a2017, walk: a2018},
{"id": "pokemon:relicanth:shiny", "dexId": 369, "name": "relicanth", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2019, "walk": a2020}, idle: a2019, walk: a2020},
{"id": "pokemon:remoraid:default", "dexId": 223, "name": "remoraid", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2021, "walk": a2022}, idle: a2021, walk: a2022},
{"id": "pokemon:remoraid:shiny", "dexId": 223, "name": "remoraid", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2023, "walk": a2024}, idle: a2023, walk: a2024},
{"id": "pokemon:rhydon:default", "dexId": 112, "name": "rhydon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2025, "walk": a2026}, idle: a2025, walk: a2026},
{"id": "pokemon:rhydon:shiny", "dexId": 112, "name": "rhydon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2027, "walk": a2028}, idle: a2027, walk: a2028},
{"id": "pokemon:rhyhorn:default", "dexId": 111, "name": "rhyhorn", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2029, "walk": a2030}, idle: a2029, walk: a2030},
{"id": "pokemon:rhyhorn:shiny", "dexId": 111, "name": "rhyhorn", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2031, "walk": a2032}, idle: a2031, walk: a2032},
{"id": "pokemon:rhyperior:default", "dexId": 464, "name": "rhyperior", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2033, "walk": a2034}, idle: a2033, walk: a2034},
{"id": "pokemon:rhyperior:shiny", "dexId": 464, "name": "rhyperior", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2035, "walk": a2036}, idle: a2035, walk: a2036},
{"id": "pokemon:riolu:default", "dexId": 447, "name": "riolu", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2037, "walk": a2038, "walk_left": a2039}, idle: a2037, walk: a2038},
{"id": "pokemon:riolu:shiny", "dexId": 447, "name": "riolu", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2040, "walk": a2041, "walk_left": a2042}, idle: a2040, walk: a2041},
{"id": "pokemon:roselia:default", "dexId": 315, "name": "roselia", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2043, "walk": a2044}, idle: a2043, walk: a2044},
{"id": "pokemon:roselia:shiny", "dexId": 315, "name": "roselia", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2045, "walk": a2046}, idle: a2045, walk: a2046},
{"id": "pokemon:roserade:default", "dexId": 407, "name": "roserade", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2047, "walk": a2048, "walk_left": a2049}, idle: a2047, walk: a2048},
{"id": "pokemon:roserade:shiny", "dexId": 407, "name": "roserade", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2050, "walk": a2051, "walk_left": a2052}, idle: a2050, walk: a2051},
{"id": "pokemon:rotom:default", "dexId": 479, "name": "rotom", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2053, "walk": a2054}, idle: a2053, walk: a2054},
{"id": "pokemon:rotom:shiny", "dexId": 479, "name": "rotom", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2055, "walk": a2056}, idle: a2055, walk: a2056},
{"id": "pokemon:rotom_fan:default", "dexId": 479, "name": "rotom_fan", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2057, "walk": a2058}, idle: a2057, walk: a2058},
{"id": "pokemon:rotom_fan:shiny", "dexId": 479, "name": "rotom_fan", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2059, "walk": a2060}, idle: a2059, walk: a2060},
{"id": "pokemon:rotom_frost:default", "dexId": 479, "name": "rotom_frost", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2061, "walk": a2062}, idle: a2061, walk: a2062},
{"id": "pokemon:rotom_frost:shiny", "dexId": 479, "name": "rotom_frost", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2063, "walk": a2064}, idle: a2063, walk: a2064},
{"id": "pokemon:rotom_heat:default", "dexId": 479, "name": "rotom_heat", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2065, "walk": a2066}, idle: a2065, walk: a2066},
{"id": "pokemon:rotom_heat:shiny", "dexId": 479, "name": "rotom_heat", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2067, "walk": a2068}, idle: a2067, walk: a2068},
{"id": "pokemon:rotom_mow:default", "dexId": 479, "name": "rotom_mow", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2069, "walk": a2070}, idle: a2069, walk: a2070},
{"id": "pokemon:rotom_mow:shiny", "dexId": 479, "name": "rotom_mow", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2071, "walk": a2072}, idle: a2071, walk: a2072},
{"id": "pokemon:rotom_wash:default", "dexId": 479, "name": "rotom_wash", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2073, "walk": a2074, "walk_left": a2075}, idle: a2073, walk: a2074},
{"id": "pokemon:rotom_wash:shiny", "dexId": 479, "name": "rotom_wash", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2076, "walk": a2077, "walk_left": a2078}, idle: a2076, walk: a2077},
{"id": "pokemon:sableye:default", "dexId": 302, "name": "sableye", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2079, "walk": a2080}, idle: a2079, walk: a2080},
{"id": "pokemon:sableye:shiny", "dexId": 302, "name": "sableye", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2081, "walk": a2082}, idle: a2081, walk: a2082},
{"id": "pokemon:salamence:default", "dexId": 373, "name": "salamence", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2083, "walk": a2084}, idle: a2083, walk: a2084},
{"id": "pokemon:salamence:shiny", "dexId": 373, "name": "salamence", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2085, "walk": a2086}, idle: a2085, walk: a2086},
{"id": "pokemon:sandshrew:default", "dexId": 27, "name": "sandshrew", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2087, "walk": a2088}, idle: a2087, walk: a2088},
{"id": "pokemon:sandshrew:shiny", "dexId": 27, "name": "sandshrew", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2089, "walk": a2090}, idle: a2089, walk: a2090},
{"id": "pokemon:sandslash:default", "dexId": 28, "name": "sandslash", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2091, "walk": a2092}, idle: a2091, walk: a2092},
{"id": "pokemon:sandslash:shiny", "dexId": 28, "name": "sandslash", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2093, "walk": a2094}, idle: a2093, walk: a2094},
{"id": "pokemon:sawk:default", "dexId": 539, "name": "sawk", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2095, "walk": a2096, "walk_left": a2097}, idle: a2095, walk: a2096},
{"id": "pokemon:sceptile:default", "dexId": 254, "name": "sceptile", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2098, "walk": a2099}, idle: a2098, walk: a2099},
{"id": "pokemon:sceptile:shiny", "dexId": 254, "name": "sceptile", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2100, "walk": a2101}, idle: a2100, walk: a2101},
{"id": "pokemon:scizor:default", "dexId": 212, "name": "scizor", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2102, "walk": a2103}, idle: a2102, walk: a2103},
{"id": "pokemon:scizor:shiny", "dexId": 212, "name": "scizor", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2104, "walk": a2105}, idle: a2104, walk: a2105},
{"id": "pokemon:scolipede:default", "dexId": 545, "name": "scolipede", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2106, "walk": a2107}, idle: a2106, walk: a2107},
{"id": "pokemon:scraggy:default", "dexId": 559, "name": "scraggy", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2108, "walk": a2109}, idle: a2108, walk: a2109},
{"id": "pokemon:scyther:default", "dexId": 123, "name": "scyther", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2110, "walk": a2111}, idle: a2110, walk: a2111},
{"id": "pokemon:scyther:shiny", "dexId": 123, "name": "scyther", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2112, "walk": a2113}, idle: a2112, walk: a2113},
{"id": "pokemon:seadra:default", "dexId": 117, "name": "seadra", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2114, "walk": a2115}, idle: a2114, walk: a2115},
{"id": "pokemon:seadra:shiny", "dexId": 117, "name": "seadra", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2116, "walk": a2117}, idle: a2116, walk: a2117},
{"id": "pokemon:seaking:default", "dexId": 119, "name": "seaking", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2118, "walk": a2119}, idle: a2118, walk: a2119},
{"id": "pokemon:seaking:shiny", "dexId": 119, "name": "seaking", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2120, "walk": a2121}, idle: a2120, walk: a2121},
{"id": "pokemon:sealeo:default", "dexId": 364, "name": "sealeo", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2122, "walk": a2123}, idle: a2122, walk: a2123},
{"id": "pokemon:sealeo:shiny", "dexId": 364, "name": "sealeo", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2124, "walk": a2125}, idle: a2124, walk: a2125},
{"id": "pokemon:seedot:default", "dexId": 273, "name": "seedot", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2126, "walk": a2127}, idle: a2126, walk: a2127},
{"id": "pokemon:seedot:shiny", "dexId": 273, "name": "seedot", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2128, "walk": a2129}, idle: a2128, walk: a2129},
{"id": "pokemon:seel:default", "dexId": 86, "name": "seel", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2130, "walk": a2131}, idle: a2130, walk: a2131},
{"id": "pokemon:seel:shiny", "dexId": 86, "name": "seel", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2132, "walk": a2133}, idle: a2132, walk: a2133},
{"id": "pokemon:sentret:default", "dexId": 161, "name": "sentret", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2134, "walk": a2135}, idle: a2134, walk: a2135},
{"id": "pokemon:sentret:shiny", "dexId": 161, "name": "sentret", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2136, "walk": a2137}, idle: a2136, walk: a2137},
{"id": "pokemon:seviper:default", "dexId": 336, "name": "seviper", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2138, "walk": a2139}, idle: a2138, walk: a2139},
{"id": "pokemon:seviper:shiny", "dexId": 336, "name": "seviper", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2140, "walk": a2141}, idle: a2140, walk: a2141},
{"id": "pokemon:sharpedo:default", "dexId": 319, "name": "sharpedo", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2142, "walk": a2143}, idle: a2142, walk: a2143},
{"id": "pokemon:sharpedo:shiny", "dexId": 319, "name": "sharpedo", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2144, "walk": a2145}, idle: a2144, walk: a2145},
{"id": "pokemon:shaymin:default", "dexId": 492, "name": "shaymin", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2146, "walk": a2147}, idle: a2146, walk: a2147},
{"id": "pokemon:shaymin:shiny", "dexId": 492, "name": "shaymin", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2148, "walk": a2149}, idle: a2148, walk: a2149},
{"id": "pokemon:shaymin_sky:default", "dexId": 492, "name": "shaymin_sky", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2150, "walk": a2151, "walk_left": a2152}, idle: a2150, walk: a2151},
{"id": "pokemon:shaymin_sky:shiny", "dexId": 492, "name": "shaymin_sky", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2153, "walk": a2154, "walk_left": a2155}, idle: a2153, walk: a2154},
{"id": "pokemon:shedinja:default", "dexId": 292, "name": "shedinja", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2156, "walk": a2157}, idle: a2156, walk: a2157},
{"id": "pokemon:shedinja:shiny", "dexId": 292, "name": "shedinja", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2158, "walk": a2159}, idle: a2158, walk: a2159},
{"id": "pokemon:shelgon:default", "dexId": 372, "name": "shelgon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2160, "walk": a2161}, idle: a2160, walk: a2161},
{"id": "pokemon:shelgon:shiny", "dexId": 372, "name": "shelgon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2162, "walk": a2163}, idle: a2162, walk: a2163},
{"id": "pokemon:shellder:default", "dexId": 90, "name": "shellder", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2164, "walk": a2165}, idle: a2164, walk: a2165},
{"id": "pokemon:shellder:shiny", "dexId": 90, "name": "shellder", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2166, "walk": a2167}, idle: a2166, walk: a2167},
{"id": "pokemon:shellos_east:default", "dexId": 422, "name": "shellos_east", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2168, "walk": a2169}, idle: a2168, walk: a2169},
{"id": "pokemon:shellos_east:shiny", "dexId": 422, "name": "shellos_east", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2170, "walk": a2171}, idle: a2170, walk: a2171},
{"id": "pokemon:shellos_west:default", "dexId": 422, "name": "shellos_west", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2172, "walk": a2173}, idle: a2172, walk: a2173},
{"id": "pokemon:shellos_west:shiny", "dexId": 422, "name": "shellos_west", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2174, "walk": a2175}, idle: a2174, walk: a2175},
{"id": "pokemon:shelmet:default", "dexId": 616, "name": "shelmet", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2176, "walk": a2177}, idle: a2176, walk: a2177},
{"id": "pokemon:shieldon:default", "dexId": 410, "name": "shieldon", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2178, "walk": a2179}, idle: a2178, walk: a2179},
{"id": "pokemon:shieldon:shiny", "dexId": 410, "name": "shieldon", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2180, "walk": a2181}, idle: a2180, walk: a2181},
{"id": "pokemon:shiftry:default", "dexId": 275, "name": "shiftry", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2182, "walk": a2183}, idle: a2182, walk: a2183},
{"id": "pokemon:shiftry:shiny", "dexId": 275, "name": "shiftry", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2184, "walk": a2185}, idle: a2184, walk: a2185},
{"id": "pokemon:shinx:default", "dexId": 403, "name": "shinx", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2186, "walk": a2187}, idle: a2186, walk: a2187},
{"id": "pokemon:shinx:shiny", "dexId": 403, "name": "shinx", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2188, "walk": a2189}, idle: a2188, walk: a2189},
{"id": "pokemon:shroomish:default", "dexId": 285, "name": "shroomish", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2190, "walk": a2191}, idle: a2190, walk: a2191},
{"id": "pokemon:shroomish:shiny", "dexId": 285, "name": "shroomish", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2192, "walk": a2193}, idle: a2192, walk: a2193},
{"id": "pokemon:shuckle:default", "dexId": 213, "name": "shuckle", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2194, "walk": a2195}, idle: a2194, walk: a2195},
{"id": "pokemon:shuckle:shiny", "dexId": 213, "name": "shuckle", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2196, "walk": a2197}, idle: a2196, walk: a2197},
{"id": "pokemon:shuppet:default", "dexId": 353, "name": "shuppet", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2198, "walk": a2199}, idle: a2198, walk: a2199},
{"id": "pokemon:shuppet:shiny", "dexId": 353, "name": "shuppet", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2200, "walk": a2201}, idle: a2200, walk: a2201},
{"id": "pokemon:sigilyph:default", "dexId": 561, "name": "sigilyph", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2202, "walk": a2203}, idle: a2202, walk: a2203},
{"id": "pokemon:silcoon:default", "dexId": 266, "name": "silcoon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2204, "walk": a2205}, idle: a2204, walk: a2205},
{"id": "pokemon:silcoon:shiny", "dexId": 266, "name": "silcoon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2206, "walk": a2207}, idle: a2206, walk: a2207},
{"id": "pokemon:skarmory:default", "dexId": 227, "name": "skarmory", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2208, "walk": a2209}, idle: a2208, walk: a2209},
{"id": "pokemon:skarmory:shiny", "dexId": 227, "name": "skarmory", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2210, "walk": a2211}, idle: a2210, walk: a2211},
{"id": "pokemon:skiploom:default", "dexId": 188, "name": "skiploom", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2212, "walk": a2213}, idle: a2212, walk: a2213},
{"id": "pokemon:skiploom:shiny", "dexId": 188, "name": "skiploom", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2214, "walk": a2215}, idle: a2214, walk: a2215},
{"id": "pokemon:skitty:default", "dexId": 300, "name": "skitty", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2216, "walk": a2217}, idle: a2216, walk: a2217},
{"id": "pokemon:skitty:shiny", "dexId": 300, "name": "skitty", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2218, "walk": a2219}, idle: a2218, walk: a2219},
{"id": "pokemon:skorupi:default", "dexId": 451, "name": "skorupi", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2220, "walk": a2221}, idle: a2220, walk: a2221},
{"id": "pokemon:skorupi:shiny", "dexId": 451, "name": "skorupi", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2222, "walk": a2223}, idle: a2222, walk: a2223},
{"id": "pokemon:skuntank:default", "dexId": 435, "name": "skuntank", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2224, "walk": a2225}, idle: a2224, walk: a2225},
{"id": "pokemon:skuntank:shiny", "dexId": 435, "name": "skuntank", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2226, "walk": a2227}, idle: a2226, walk: a2227},
{"id": "pokemon:slaking:default", "dexId": 289, "name": "slaking", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2228, "walk": a2229}, idle: a2228, walk: a2229},
{"id": "pokemon:slaking:shiny", "dexId": 289, "name": "slaking", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2230, "walk": a2231}, idle: a2230, walk: a2231},
{"id": "pokemon:slakoth:default", "dexId": 287, "name": "slakoth", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2232, "walk": a2233}, idle: a2232, walk: a2233},
{"id": "pokemon:slakoth:shiny", "dexId": 287, "name": "slakoth", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2234, "walk": a2235}, idle: a2234, walk: a2235},
{"id": "pokemon:slowbro:default", "dexId": 80, "name": "slowbro", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2236, "walk": a2237}, idle: a2236, walk: a2237},
{"id": "pokemon:slowbro:shiny", "dexId": 80, "name": "slowbro", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2238, "walk": a2239}, idle: a2238, walk: a2239},
{"id": "pokemon:slowking:default", "dexId": 199, "name": "slowking", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2240, "walk": a2241}, idle: a2240, walk: a2241},
{"id": "pokemon:slowking:shiny", "dexId": 199, "name": "slowking", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2242, "walk": a2243}, idle: a2242, walk: a2243},
{"id": "pokemon:slowpoke:default", "dexId": 79, "name": "slowpoke", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2244, "walk": a2245}, idle: a2244, walk: a2245},
{"id": "pokemon:slowpoke:shiny", "dexId": 79, "name": "slowpoke", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2246, "walk": a2247}, idle: a2246, walk: a2247},
{"id": "pokemon:slugma:default", "dexId": 218, "name": "slugma", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2248, "walk": a2249}, idle: a2248, walk: a2249},
{"id": "pokemon:slugma:shiny", "dexId": 218, "name": "slugma", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2250, "walk": a2251}, idle: a2250, walk: a2251},
{"id": "pokemon:smeargle:default", "dexId": 235, "name": "smeargle", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2252, "walk": a2253}, idle: a2252, walk: a2253},
{"id": "pokemon:smeargle:shiny", "dexId": 235, "name": "smeargle", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2254, "walk": a2255}, idle: a2254, walk: a2255},
{"id": "pokemon:smoochum:default", "dexId": 238, "name": "smoochum", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2256, "walk": a2257}, idle: a2256, walk: a2257},
{"id": "pokemon:smoochum:shiny", "dexId": 238, "name": "smoochum", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2258, "walk": a2259}, idle: a2258, walk: a2259},
{"id": "pokemon:sneasel:default", "dexId": 215, "name": "sneasel", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2260, "walk": a2261}, idle: a2260, walk: a2261},
{"id": "pokemon:sneasel:shiny", "dexId": 215, "name": "sneasel", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2262, "walk": a2263}, idle: a2262, walk: a2263},
{"id": "pokemon:snorlax:default", "dexId": 143, "name": "snorlax", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2264, "walk": a2265}, idle: a2264, walk: a2265},
{"id": "pokemon:snorlax:shiny", "dexId": 143, "name": "snorlax", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2266, "walk": a2267}, idle: a2266, walk: a2267},
{"id": "pokemon:snorunt:default", "dexId": 361, "name": "snorunt", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2268, "walk": a2269}, idle: a2268, walk: a2269},
{"id": "pokemon:snorunt:shiny", "dexId": 361, "name": "snorunt", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2270, "walk": a2271}, idle: a2270, walk: a2271},
{"id": "pokemon:snover:default", "dexId": 459, "name": "snover", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2272, "walk": a2273}, idle: a2272, walk: a2273},
{"id": "pokemon:snover:shiny", "dexId": 459, "name": "snover", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2274, "walk": a2275}, idle: a2274, walk: a2275},
{"id": "pokemon:snubbull:default", "dexId": 209, "name": "snubbull", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2276, "walk": a2277}, idle: a2276, walk: a2277},
{"id": "pokemon:snubbull:shiny", "dexId": 209, "name": "snubbull", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2278, "walk": a2279}, idle: a2278, walk: a2279},
{"id": "pokemon:solrock:default", "dexId": 338, "name": "solrock", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2280, "walk": a2281}, idle: a2280, walk: a2281},
{"id": "pokemon:solrock:shiny", "dexId": 338, "name": "solrock", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2282, "walk": a2283}, idle: a2282, walk: a2283},
{"id": "pokemon:spearow:default", "dexId": 21, "name": "spearow", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2284, "walk": a2285}, idle: a2284, walk: a2285},
{"id": "pokemon:spearow:shiny", "dexId": 21, "name": "spearow", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2286, "walk": a2287}, idle: a2286, walk: a2287},
{"id": "pokemon:spheal:default", "dexId": 363, "name": "spheal", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2288, "walk": a2289}, idle: a2288, walk: a2289},
{"id": "pokemon:spheal:shiny", "dexId": 363, "name": "spheal", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2290, "walk": a2291}, idle: a2290, walk: a2291},
{"id": "pokemon:spinarak:default", "dexId": 167, "name": "spinarak", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2292, "walk": a2293}, idle: a2292, walk: a2293},
{"id": "pokemon:spinarak:shiny", "dexId": 167, "name": "spinarak", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2294, "walk": a2295}, idle: a2294, walk: a2295},
{"id": "pokemon:spinda:default", "dexId": 327, "name": "spinda", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2296, "walk": a2297}, idle: a2296, walk: a2297},
{"id": "pokemon:spinda:shiny", "dexId": 327, "name": "spinda", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2298, "walk": a2299}, idle: a2298, walk: a2299},
{"id": "pokemon:spiritomb:default", "dexId": 442, "name": "spiritomb", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2300, "walk": a2301}, idle: a2300, walk: a2301},
{"id": "pokemon:spiritomb:shiny", "dexId": 442, "name": "spiritomb", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2302, "walk": a2303}, idle: a2302, walk: a2303},
{"id": "pokemon:spoink:default", "dexId": 325, "name": "spoink", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2304, "walk": a2305}, idle: a2304, walk: a2305},
{"id": "pokemon:spoink:shiny", "dexId": 325, "name": "spoink", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2306, "walk": a2307}, idle: a2306, walk: a2307},
{"id": "pokemon:squirtle:default", "dexId": 7, "name": "squirtle", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2308, "walk": a2309}, idle: a2308, walk: a2309},
{"id": "pokemon:squirtle:shiny", "dexId": 7, "name": "squirtle", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2310, "walk": a2311}, idle: a2310, walk: a2311},
{"id": "pokemon:stantler:default", "dexId": 234, "name": "stantler", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2312, "walk": a2313}, idle: a2312, walk: a2313},
{"id": "pokemon:stantler:shiny", "dexId": 234, "name": "stantler", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2314, "walk": a2315}, idle: a2314, walk: a2315},
{"id": "pokemon:staraptor:default", "dexId": 398, "name": "staraptor", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2316, "walk": a2317}, idle: a2316, walk: a2317},
{"id": "pokemon:staraptor:shiny", "dexId": 398, "name": "staraptor", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2318, "walk": a2319}, idle: a2318, walk: a2319},
{"id": "pokemon:staravia:default", "dexId": 397, "name": "staravia", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2320, "walk": a2321}, idle: a2320, walk: a2321},
{"id": "pokemon:staravia:shiny", "dexId": 397, "name": "staravia", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2322, "walk": a2323}, idle: a2322, walk: a2323},
{"id": "pokemon:starly:default", "dexId": 396, "name": "starly", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2324, "walk": a2325}, idle: a2324, walk: a2325},
{"id": "pokemon:starly:shiny", "dexId": 396, "name": "starly", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2326, "walk": a2327}, idle: a2326, walk: a2327},
{"id": "pokemon:starmie:default", "dexId": 121, "name": "starmie", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2328, "walk": a2329}, idle: a2328, walk: a2329},
{"id": "pokemon:starmie:shiny", "dexId": 121, "name": "starmie", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2330, "walk": a2331}, idle: a2330, walk: a2331},
{"id": "pokemon:staryu:default", "dexId": 120, "name": "staryu", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2332, "walk": a2333}, idle: a2332, walk: a2333},
{"id": "pokemon:staryu:shiny", "dexId": 120, "name": "staryu", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2334, "walk": a2335}, idle: a2334, walk: a2335},
{"id": "pokemon:steelix:default", "dexId": 208, "name": "steelix", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2336, "walk": a2337}, idle: a2336, walk: a2337},
{"id": "pokemon:steelix:shiny", "dexId": 208, "name": "steelix", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2338, "walk": a2339}, idle: a2338, walk: a2339},
{"id": "pokemon:steelix_female:default", "dexId": 208, "name": "steelix_female", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2340, "walk": a2341}, idle: a2340, walk: a2341},
{"id": "pokemon:steelix_female:shiny", "dexId": 208, "name": "steelix_female", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2342, "walk": a2343}, idle: a2342, walk: a2343},
{"id": "pokemon:stunfisk:default", "dexId": 618, "name": "stunfisk", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2344, "walk": a2345}, idle: a2344, walk: a2345},
{"id": "pokemon:stunky:default", "dexId": 434, "name": "stunky", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2346, "walk": a2347}, idle: a2346, walk: a2347},
{"id": "pokemon:stunky:shiny", "dexId": 434, "name": "stunky", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2348, "walk": a2349}, idle: a2348, walk: a2349},
{"id": "pokemon:sudowoodo:default", "dexId": 185, "name": "sudowoodo", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2350, "walk": a2351}, idle: a2350, walk: a2351},
{"id": "pokemon:sudowoodo:shiny", "dexId": 185, "name": "sudowoodo", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2352, "walk": a2353}, idle: a2352, walk: a2353},
{"id": "pokemon:suicune:default", "dexId": 245, "name": "suicune", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2354, "walk": a2355}, idle: a2354, walk: a2355},
{"id": "pokemon:suicune:shiny", "dexId": 245, "name": "suicune", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2356, "walk": a2357}, idle: a2356, walk: a2357},
{"id": "pokemon:sunflora:default", "dexId": 192, "name": "sunflora", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2358, "walk": a2359}, idle: a2358, walk: a2359},
{"id": "pokemon:sunflora:shiny", "dexId": 192, "name": "sunflora", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2360, "walk": a2361}, idle: a2360, walk: a2361},
{"id": "pokemon:sunkern:default", "dexId": 191, "name": "sunkern", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2362, "walk": a2363}, idle: a2362, walk: a2363},
{"id": "pokemon:sunkern:shiny", "dexId": 191, "name": "sunkern", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2364, "walk": a2365}, idle: a2364, walk: a2365},
{"id": "pokemon:surskit:default", "dexId": 283, "name": "surskit", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2366, "walk": a2367}, idle: a2366, walk: a2367},
{"id": "pokemon:surskit:shiny", "dexId": 283, "name": "surskit", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2368, "walk": a2369}, idle: a2368, walk: a2369},
{"id": "pokemon:swablu:default", "dexId": 333, "name": "swablu", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2370, "walk": a2371}, idle: a2370, walk: a2371},
{"id": "pokemon:swablu:shiny", "dexId": 333, "name": "swablu", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2372, "walk": a2373}, idle: a2372, walk: a2373},
{"id": "pokemon:swalot:default", "dexId": 317, "name": "swalot", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2374, "walk": a2375}, idle: a2374, walk: a2375},
{"id": "pokemon:swalot:shiny", "dexId": 317, "name": "swalot", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2376, "walk": a2377}, idle: a2376, walk: a2377},
{"id": "pokemon:swampert:default", "dexId": 260, "name": "swampert", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2378, "walk": a2379}, idle: a2378, walk: a2379},
{"id": "pokemon:swampert:shiny", "dexId": 260, "name": "swampert", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2380, "walk": a2381}, idle: a2380, walk: a2381},
{"id": "pokemon:swellow:default", "dexId": 277, "name": "swellow", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2382, "walk": a2383}, idle: a2382, walk: a2383},
{"id": "pokemon:swellow:shiny", "dexId": 277, "name": "swellow", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2384, "walk": a2385}, idle: a2384, walk: a2385},
{"id": "pokemon:swinub:default", "dexId": 220, "name": "swinub", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2386, "walk": a2387}, idle: a2386, walk: a2387},
{"id": "pokemon:swinub:shiny", "dexId": 220, "name": "swinub", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2388, "walk": a2389}, idle: a2388, walk: a2389},
{"id": "pokemon:taillow:default", "dexId": 276, "name": "taillow", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2390, "walk": a2391}, idle: a2390, walk: a2391},
{"id": "pokemon:taillow:shiny", "dexId": 276, "name": "taillow", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2392, "walk": a2393}, idle: a2392, walk: a2393},
{"id": "pokemon:tangela:default", "dexId": 114, "name": "tangela", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2394, "walk": a2395}, idle: a2394, walk: a2395},
{"id": "pokemon:tangela:shiny", "dexId": 114, "name": "tangela", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2396, "walk": a2397}, idle: a2396, walk: a2397},
{"id": "pokemon:tangrowth:default", "dexId": 465, "name": "tangrowth", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2398, "walk": a2399}, idle: a2398, walk: a2399},
{"id": "pokemon:tangrowth:shiny", "dexId": 465, "name": "tangrowth", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2400, "walk": a2401}, idle: a2400, walk: a2401},
{"id": "pokemon:tauros:default", "dexId": 128, "name": "tauros", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2402, "walk": a2403}, idle: a2402, walk: a2403},
{"id": "pokemon:tauros:shiny", "dexId": 128, "name": "tauros", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2404, "walk": a2405}, idle: a2404, walk: a2405},
{"id": "pokemon:teddiursa:default", "dexId": 216, "name": "teddiursa", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2406, "walk": a2407}, idle: a2406, walk: a2407},
{"id": "pokemon:teddiursa:shiny", "dexId": 216, "name": "teddiursa", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2408, "walk": a2409}, idle: a2408, walk: a2409},
{"id": "pokemon:tentacool:default", "dexId": 72, "name": "tentacool", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2410, "walk": a2411}, idle: a2410, walk: a2411},
{"id": "pokemon:tentacool:shiny", "dexId": 72, "name": "tentacool", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2412, "walk": a2413}, idle: a2412, walk: a2413},
{"id": "pokemon:tentacruel:default", "dexId": 73, "name": "tentacruel", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2414, "walk": a2415}, idle: a2414, walk: a2415},
{"id": "pokemon:tentacruel:shiny", "dexId": 73, "name": "tentacruel", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2416, "walk": a2417}, idle: a2416, walk: a2417},
{"id": "pokemon:terrakion:default", "dexId": 639, "name": "terrakion", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2418, "walk": a2419}, idle: a2418, walk: a2419},
{"id": "pokemon:throh:default", "dexId": 538, "name": "throh", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2420, "walk": a2421}, idle: a2420, walk: a2421},
{"id": "pokemon:tirtouga:default", "dexId": 564, "name": "tirtouga", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2422, "walk": a2423}, idle: a2422, walk: a2423},
{"id": "pokemon:togekiss:default", "dexId": 468, "name": "togekiss", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2424, "walk": a2425, "walk_left": a2426}, idle: a2424, walk: a2425},
{"id": "pokemon:togekiss:shiny", "dexId": 468, "name": "togekiss", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2427, "walk": a2428, "walk_left": a2429}, idle: a2427, walk: a2428},
{"id": "pokemon:togepi:default", "dexId": 175, "name": "togepi", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2430, "walk": a2431}, idle: a2430, walk: a2431},
{"id": "pokemon:togepi:shiny", "dexId": 175, "name": "togepi", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2432, "walk": a2433}, idle: a2432, walk: a2433},
{"id": "pokemon:togetic:default", "dexId": 176, "name": "togetic", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2434, "walk": a2435}, idle: a2434, walk: a2435},
{"id": "pokemon:togetic:shiny", "dexId": 176, "name": "togetic", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2436, "walk": a2437}, idle: a2436, walk: a2437},
{"id": "pokemon:torchic:default", "dexId": 255, "name": "torchic", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2438, "walk": a2439}, idle: a2438, walk: a2439},
{"id": "pokemon:torchic:shiny", "dexId": 255, "name": "torchic", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2440, "walk": a2441}, idle: a2440, walk: a2441},
{"id": "pokemon:torkoal:default", "dexId": 324, "name": "torkoal", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2442, "walk": a2443}, idle: a2442, walk: a2443},
{"id": "pokemon:torkoal:shiny", "dexId": 324, "name": "torkoal", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2444, "walk": a2445}, idle: a2444, walk: a2445},
{"id": "pokemon:torterra:default", "dexId": 389, "name": "torterra", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2446, "walk": a2447, "walk_left": a2448}, idle: a2446, walk: a2447},
{"id": "pokemon:torterra:shiny", "dexId": 389, "name": "torterra", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2449, "walk": a2450, "walk_left": a2451}, idle: a2449, walk: a2450},
{"id": "pokemon:totodile:default", "dexId": 158, "name": "totodile", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2452, "walk": a2453}, idle: a2452, walk: a2453},
{"id": "pokemon:totodile:shiny", "dexId": 158, "name": "totodile", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2454, "walk": a2455}, idle: a2454, walk: a2455},
{"id": "pokemon:toxicroak:default", "dexId": 454, "name": "toxicroak", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2456, "walk": a2457}, idle: a2456, walk: a2457},
{"id": "pokemon:toxicroak:shiny", "dexId": 454, "name": "toxicroak", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2458, "walk": a2459}, idle: a2458, walk: a2459},
{"id": "pokemon:trapinch:default", "dexId": 328, "name": "trapinch", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2460, "walk": a2461}, idle: a2460, walk: a2461},
{"id": "pokemon:trapinch:shiny", "dexId": 328, "name": "trapinch", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2462, "walk": a2463}, idle: a2462, walk: a2463},
{"id": "pokemon:treecko:default", "dexId": 252, "name": "treecko", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2464, "walk": a2465}, idle: a2464, walk: a2465},
{"id": "pokemon:treecko:shiny", "dexId": 252, "name": "treecko", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2466, "walk": a2467}, idle: a2466, walk: a2467},
{"id": "pokemon:tropius:default", "dexId": 357, "name": "tropius", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2468, "walk": a2469}, idle: a2468, walk: a2469},
{"id": "pokemon:tropius:shiny", "dexId": 357, "name": "tropius", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2470, "walk": a2471}, idle: a2470, walk: a2471},
{"id": "pokemon:turtwig:default", "dexId": 387, "name": "turtwig", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2472, "walk": a2473}, idle: a2472, walk: a2473},
{"id": "pokemon:turtwig:shiny", "dexId": 387, "name": "turtwig", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2474, "walk": a2475}, idle: a2474, walk: a2475},
{"id": "pokemon:tympole:default", "dexId": 535, "name": "tympole", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2476, "walk": a2477}, idle: a2476, walk: a2477},
{"id": "pokemon:typhlosion:default", "dexId": 157, "name": "typhlosion", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2478, "walk": a2479}, idle: a2478, walk: a2479},
{"id": "pokemon:typhlosion:shiny", "dexId": 157, "name": "typhlosion", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2480, "walk": a2481}, idle: a2480, walk: a2481},
{"id": "pokemon:tyranitar:default", "dexId": 248, "name": "tyranitar", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2482, "walk": a2483}, idle: a2482, walk: a2483},
{"id": "pokemon:tyranitar:shiny", "dexId": 248, "name": "tyranitar", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2484, "walk": a2485}, idle: a2484, walk: a2485},
{"id": "pokemon:tyrogue:default", "dexId": 236, "name": "tyrogue", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2486, "walk": a2487}, idle: a2486, walk: a2487},
{"id": "pokemon:tyrogue:shiny", "dexId": 236, "name": "tyrogue", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2488, "walk": a2489}, idle: a2488, walk: a2489},
{"id": "pokemon:umbreon:default", "dexId": 197, "name": "umbreon", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2490, "walk": a2491}, idle: a2490, walk: a2491},
{"id": "pokemon:umbreon:shiny", "dexId": 197, "name": "umbreon", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2492, "walk": a2493}, idle: a2492, walk: a2493},
{"id": "pokemon:unown_a:default", "dexId": 201, "name": "unown_a", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2494, "walk": a2495}, idle: a2494, walk: a2495},
{"id": "pokemon:unown_a:shiny", "dexId": 201, "name": "unown_a", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2496, "walk": a2497}, idle: a2496, walk: a2497},
{"id": "pokemon:unown_b:default", "dexId": 201, "name": "unown_b", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2498, "walk": a2499}, idle: a2498, walk: a2499},
{"id": "pokemon:unown_b:shiny", "dexId": 201, "name": "unown_b", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2500, "walk": a2501}, idle: a2500, walk: a2501},
{"id": "pokemon:unown_c:default", "dexId": 201, "name": "unown_c", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2502, "walk": a2503}, idle: a2502, walk: a2503},
{"id": "pokemon:unown_c:shiny", "dexId": 201, "name": "unown_c", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2504, "walk": a2505}, idle: a2504, walk: a2505},
{"id": "pokemon:unown_d:default", "dexId": 201, "name": "unown_d", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2506, "walk": a2507}, idle: a2506, walk: a2507},
{"id": "pokemon:unown_d:shiny", "dexId": 201, "name": "unown_d", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2508, "walk": a2509}, idle: a2508, walk: a2509},
{"id": "pokemon:unown_e:default", "dexId": 201, "name": "unown_e", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2510, "walk": a2511}, idle: a2510, walk: a2511},
{"id": "pokemon:unown_e:shiny", "dexId": 201, "name": "unown_e", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2512, "walk": a2513}, idle: a2512, walk: a2513},
{"id": "pokemon:unown_exclamation:default", "dexId": 201, "name": "unown_exclamation", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2514, "walk": a2515}, idle: a2514, walk: a2515},
{"id": "pokemon:unown_exclamation:shiny", "dexId": 201, "name": "unown_exclamation", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2516, "walk": a2517}, idle: a2516, walk: a2517},
{"id": "pokemon:unown_f:default", "dexId": 201, "name": "unown_f", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2518, "walk": a2519}, idle: a2518, walk: a2519},
{"id": "pokemon:unown_f:shiny", "dexId": 201, "name": "unown_f", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2520, "walk": a2521}, idle: a2520, walk: a2521},
{"id": "pokemon:unown_g:default", "dexId": 201, "name": "unown_g", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2522, "walk": a2523}, idle: a2522, walk: a2523},
{"id": "pokemon:unown_g:shiny", "dexId": 201, "name": "unown_g", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2524, "walk": a2525}, idle: a2524, walk: a2525},
{"id": "pokemon:unown_h:default", "dexId": 201, "name": "unown_h", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2526, "walk": a2527}, idle: a2526, walk: a2527},
{"id": "pokemon:unown_h:shiny", "dexId": 201, "name": "unown_h", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2528, "walk": a2529}, idle: a2528, walk: a2529},
{"id": "pokemon:unown_i:default", "dexId": 201, "name": "unown_i", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2530, "walk": a2531}, idle: a2530, walk: a2531},
{"id": "pokemon:unown_i:shiny", "dexId": 201, "name": "unown_i", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2532, "walk": a2533}, idle: a2532, walk: a2533},
{"id": "pokemon:unown_j:default", "dexId": 201, "name": "unown_j", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2534, "walk": a2535}, idle: a2534, walk: a2535},
{"id": "pokemon:unown_j:shiny", "dexId": 201, "name": "unown_j", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2536, "walk": a2537}, idle: a2536, walk: a2537},
{"id": "pokemon:unown_k:default", "dexId": 201, "name": "unown_k", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2538, "walk": a2539}, idle: a2538, walk: a2539},
{"id": "pokemon:unown_k:shiny", "dexId": 201, "name": "unown_k", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2540, "walk": a2541}, idle: a2540, walk: a2541},
{"id": "pokemon:unown_l:default", "dexId": 201, "name": "unown_l", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2542, "walk": a2543}, idle: a2542, walk: a2543},
{"id": "pokemon:unown_l:shiny", "dexId": 201, "name": "unown_l", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2544, "walk": a2545}, idle: a2544, walk: a2545},
{"id": "pokemon:unown_m:default", "dexId": 201, "name": "unown_m", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2546, "walk": a2547}, idle: a2546, walk: a2547},
{"id": "pokemon:unown_m:shiny", "dexId": 201, "name": "unown_m", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2548, "walk": a2549}, idle: a2548, walk: a2549},
{"id": "pokemon:unown_n:default", "dexId": 201, "name": "unown_n", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2550, "walk": a2551}, idle: a2550, walk: a2551},
{"id": "pokemon:unown_n:shiny", "dexId": 201, "name": "unown_n", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2552, "walk": a2553}, idle: a2552, walk: a2553},
{"id": "pokemon:unown_o:default", "dexId": 201, "name": "unown_o", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2554, "walk": a2555}, idle: a2554, walk: a2555},
{"id": "pokemon:unown_o:shiny", "dexId": 201, "name": "unown_o", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2556, "walk": a2557}, idle: a2556, walk: a2557},
{"id": "pokemon:unown_p:default", "dexId": 201, "name": "unown_p", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2558, "walk": a2559}, idle: a2558, walk: a2559},
{"id": "pokemon:unown_p:shiny", "dexId": 201, "name": "unown_p", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2560, "walk": a2561}, idle: a2560, walk: a2561},
{"id": "pokemon:unown_q:default", "dexId": 201, "name": "unown_q", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2562, "walk": a2563}, idle: a2562, walk: a2563},
{"id": "pokemon:unown_q:shiny", "dexId": 201, "name": "unown_q", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2564, "walk": a2565}, idle: a2564, walk: a2565},
{"id": "pokemon:unown_question:default", "dexId": 201, "name": "unown_question", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2566, "walk": a2567}, idle: a2566, walk: a2567},
{"id": "pokemon:unown_question:shiny", "dexId": 201, "name": "unown_question", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2568, "walk": a2569}, idle: a2568, walk: a2569},
{"id": "pokemon:unown_r:default", "dexId": 201, "name": "unown_r", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2570, "walk": a2571}, idle: a2570, walk: a2571},
{"id": "pokemon:unown_r:shiny", "dexId": 201, "name": "unown_r", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2572, "walk": a2573}, idle: a2572, walk: a2573},
{"id": "pokemon:unown_s:default", "dexId": 201, "name": "unown_s", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2574, "walk": a2575}, idle: a2574, walk: a2575},
{"id": "pokemon:unown_s:shiny", "dexId": 201, "name": "unown_s", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2576, "walk": a2577}, idle: a2576, walk: a2577},
{"id": "pokemon:unown_t:default", "dexId": 201, "name": "unown_t", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2578, "walk": a2579}, idle: a2578, walk: a2579},
{"id": "pokemon:unown_t:shiny", "dexId": 201, "name": "unown_t", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2580, "walk": a2581}, idle: a2580, walk: a2581},
{"id": "pokemon:unown_u:default", "dexId": 201, "name": "unown_u", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2582, "walk": a2583}, idle: a2582, walk: a2583},
{"id": "pokemon:unown_u:shiny", "dexId": 201, "name": "unown_u", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2584, "walk": a2585}, idle: a2584, walk: a2585},
{"id": "pokemon:unown_v:default", "dexId": 201, "name": "unown_v", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2586, "walk": a2587}, idle: a2586, walk: a2587},
{"id": "pokemon:unown_v:shiny", "dexId": 201, "name": "unown_v", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2588, "walk": a2589}, idle: a2588, walk: a2589},
{"id": "pokemon:unown_w:default", "dexId": 201, "name": "unown_w", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2590, "walk": a2591}, idle: a2590, walk: a2591},
{"id": "pokemon:unown_w:shiny", "dexId": 201, "name": "unown_w", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2592, "walk": a2593}, idle: a2592, walk: a2593},
{"id": "pokemon:unown_x:default", "dexId": 201, "name": "unown_x", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2594, "walk": a2595}, idle: a2594, walk: a2595},
{"id": "pokemon:unown_x:shiny", "dexId": 201, "name": "unown_x", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2596, "walk": a2597}, idle: a2596, walk: a2597},
{"id": "pokemon:unown_y:default", "dexId": 201, "name": "unown_y", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2598, "walk": a2599}, idle: a2598, walk: a2599},
{"id": "pokemon:unown_y:shiny", "dexId": 201, "name": "unown_y", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2600, "walk": a2601}, idle: a2600, walk: a2601},
{"id": "pokemon:unown_z:default", "dexId": 201, "name": "unown_z", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2602, "walk": a2603}, idle: a2602, walk: a2603},
{"id": "pokemon:unown_z:shiny", "dexId": 201, "name": "unown_z", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2604, "walk": a2605}, idle: a2604, walk: a2605},
{"id": "pokemon:ursaring:default", "dexId": 217, "name": "ursaring", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2606, "walk": a2607}, idle: a2606, walk: a2607},
{"id": "pokemon:ursaring:shiny", "dexId": 217, "name": "ursaring", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2608, "walk": a2609}, idle: a2608, walk: a2609},
{"id": "pokemon:uxie:default", "dexId": 480, "name": "uxie", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2610, "walk": a2611}, idle: a2610, walk: a2611},
{"id": "pokemon:uxie:shiny", "dexId": 480, "name": "uxie", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2612, "walk": a2613}, idle: a2612, walk: a2613},
{"id": "pokemon:vanillish:default", "dexId": 583, "name": "vanillish", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2614, "walk": a2615}, idle: a2614, walk: a2615},
{"id": "pokemon:vaporeon:default", "dexId": 134, "name": "vaporeon", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2616, "walk": a2617}, idle: a2616, walk: a2617},
{"id": "pokemon:vaporeon:shiny", "dexId": 134, "name": "vaporeon", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2618, "walk": a2619}, idle: a2618, walk: a2619},
{"id": "pokemon:venomoth:default", "dexId": 49, "name": "venomoth", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2620, "walk": a2621}, idle: a2620, walk: a2621},
{"id": "pokemon:venomoth:shiny", "dexId": 49, "name": "venomoth", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2622, "walk": a2623}, idle: a2622, walk: a2623},
{"id": "pokemon:venonat:default", "dexId": 48, "name": "venonat", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2624, "walk": a2625}, idle: a2624, walk: a2625},
{"id": "pokemon:venonat:shiny", "dexId": 48, "name": "venonat", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2626, "walk": a2627}, idle: a2626, walk: a2627},
{"id": "pokemon:venusaur:default", "dexId": 3, "name": "venusaur", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2628, "walk": a2629}, idle: a2628, walk: a2629},
{"id": "pokemon:venusaur:shiny", "dexId": 3, "name": "venusaur", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2630, "walk": a2631}, idle: a2630, walk: a2631},
{"id": "pokemon:venusaur_female:default", "dexId": 3, "name": "venusaur_female", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2632, "walk": a2633}, idle: a2632, walk: a2633},
{"id": "pokemon:venusaur_female:shiny", "dexId": 3, "name": "venusaur_female", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2634, "walk": a2635}, idle: a2634, walk: a2635},
{"id": "pokemon:vespiquen:default", "dexId": 416, "name": "vespiquen", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2636, "walk": a2637}, idle: a2636, walk: a2637},
{"id": "pokemon:vespiquen:shiny", "dexId": 416, "name": "vespiquen", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2638, "walk": a2639}, idle: a2638, walk: a2639},
{"id": "pokemon:vibrava:default", "dexId": 329, "name": "vibrava", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2640, "walk": a2641}, idle: a2640, walk: a2641},
{"id": "pokemon:vibrava:shiny", "dexId": 329, "name": "vibrava", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2642, "walk": a2643}, idle: a2642, walk: a2643},
{"id": "pokemon:victini:default", "dexId": 494, "name": "victini", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2644, "walk": a2645}, idle: a2644, walk: a2645},
{"id": "pokemon:victreebel:default", "dexId": 71, "name": "victreebel", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2646, "walk": a2647}, idle: a2646, walk: a2647},
{"id": "pokemon:victreebel:shiny", "dexId": 71, "name": "victreebel", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2648, "walk": a2649}, idle: a2648, walk: a2649},
{"id": "pokemon:vigoroth:default", "dexId": 288, "name": "vigoroth", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2650, "walk": a2651}, idle: a2650, walk: a2651},
{"id": "pokemon:vigoroth:shiny", "dexId": 288, "name": "vigoroth", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2652, "walk": a2653}, idle: a2652, walk: a2653},
{"id": "pokemon:vileplume:default", "dexId": 45, "name": "vileplume", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2654, "walk": a2655}, idle: a2654, walk: a2655},
{"id": "pokemon:vileplume:shiny", "dexId": 45, "name": "vileplume", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2656, "walk": a2657}, idle: a2656, walk: a2657},
{"id": "pokemon:virizion:default", "dexId": 640, "name": "virizion", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2658, "walk": a2659}, idle: a2658, walk: a2659},
{"id": "pokemon:volbeat:default", "dexId": 313, "name": "volbeat", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2660, "walk": a2661}, idle: a2660, walk: a2661},
{"id": "pokemon:volbeat:shiny", "dexId": 313, "name": "volbeat", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2662, "walk": a2663}, idle: a2662, walk: a2663},
{"id": "pokemon:voltorb:default", "dexId": 100, "name": "voltorb", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2664, "walk": a2665}, idle: a2664, walk: a2665},
{"id": "pokemon:voltorb:shiny", "dexId": 100, "name": "voltorb", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2666, "walk": a2667}, idle: a2666, walk: a2667},
{"id": "pokemon:vulpix:default", "dexId": 37, "name": "vulpix", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2668, "walk": a2669}, idle: a2668, walk: a2669},
{"id": "pokemon:vulpix:shiny", "dexId": 37, "name": "vulpix", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2670, "walk": a2671}, idle: a2670, walk: a2671},
{"id": "pokemon:wailmer:default", "dexId": 320, "name": "wailmer", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2672, "walk": a2673}, idle: a2672, walk: a2673},
{"id": "pokemon:wailmer:shiny", "dexId": 320, "name": "wailmer", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2674, "walk": a2675}, idle: a2674, walk: a2675},
{"id": "pokemon:wailord:default", "dexId": 321, "name": "wailord", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2676, "walk": a2677}, idle: a2676, walk: a2677},
{"id": "pokemon:wailord:shiny", "dexId": 321, "name": "wailord", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2678, "walk": a2679}, idle: a2678, walk: a2679},
{"id": "pokemon:walrein:default", "dexId": 365, "name": "walrein", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2680, "walk": a2681}, idle: a2680, walk: a2681},
{"id": "pokemon:walrein:shiny", "dexId": 365, "name": "walrein", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2682, "walk": a2683}, idle: a2682, walk: a2683},
{"id": "pokemon:wartortle:default", "dexId": 8, "name": "wartortle", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2684, "walk": a2685}, idle: a2684, walk: a2685},
{"id": "pokemon:wartortle:shiny", "dexId": 8, "name": "wartortle", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2686, "walk": a2687}, idle: a2686, walk: a2687},
{"id": "pokemon:watchog:default", "dexId": 505, "name": "watchog", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2688, "walk": a2689}, idle: a2688, walk: a2689},
{"id": "pokemon:weavile:default", "dexId": 461, "name": "weavile", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2690, "walk": a2691, "walk_left": a2692}, idle: a2690, walk: a2691},
{"id": "pokemon:weavile:shiny", "dexId": 461, "name": "weavile", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2693, "walk": a2694, "walk_left": a2695}, idle: a2693, walk: a2694},
{"id": "pokemon:weedle:default", "dexId": 13, "name": "weedle", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2696, "walk": a2697}, idle: a2696, walk: a2697},
{"id": "pokemon:weedle:shiny", "dexId": 13, "name": "weedle", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2698, "walk": a2699}, idle: a2698, walk: a2699},
{"id": "pokemon:weepinbell:default", "dexId": 70, "name": "weepinbell", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2700, "walk": a2701}, idle: a2700, walk: a2701},
{"id": "pokemon:weepinbell:shiny", "dexId": 70, "name": "weepinbell", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2702, "walk": a2703}, idle: a2702, walk: a2703},
{"id": "pokemon:weezing:default", "dexId": 110, "name": "weezing", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2704, "walk": a2705}, idle: a2704, walk: a2705},
{"id": "pokemon:weezing:shiny", "dexId": 110, "name": "weezing", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2706, "walk": a2707}, idle: a2706, walk: a2707},
{"id": "pokemon:whiscash:default", "dexId": 340, "name": "whiscash", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2708, "walk": a2709}, idle: a2708, walk: a2709},
{"id": "pokemon:whiscash:shiny", "dexId": 340, "name": "whiscash", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2710, "walk": a2711}, idle: a2710, walk: a2711},
{"id": "pokemon:whismur:default", "dexId": 293, "name": "whismur", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2712, "walk": a2713}, idle: a2712, walk: a2713},
{"id": "pokemon:whismur:shiny", "dexId": 293, "name": "whismur", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2714, "walk": a2715}, idle: a2714, walk: a2715},
{"id": "pokemon:wigglytuff:default", "dexId": 40, "name": "wigglytuff", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2716, "walk": a2717}, idle: a2716, walk: a2717},
{"id": "pokemon:wigglytuff:shiny", "dexId": 40, "name": "wigglytuff", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2718, "walk": a2719}, idle: a2718, walk: a2719},
{"id": "pokemon:wingull:default", "dexId": 278, "name": "wingull", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2720, "walk": a2721}, idle: a2720, walk: a2721},
{"id": "pokemon:wingull:shiny", "dexId": 278, "name": "wingull", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2722, "walk": a2723}, idle: a2722, walk: a2723},
{"id": "pokemon:wobbuffet_female:default", "dexId": 202, "name": "wobbuffet_female", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2724, "walk": a2725}, idle: a2724, walk: a2725},
{"id": "pokemon:wobbuffet_female:shiny", "dexId": 202, "name": "wobbuffet_female", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2726, "walk": a2727}, idle: a2726, walk: a2727},
{"id": "pokemon:wobbuffet_male:default", "dexId": 202, "name": "wobbuffet_male", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2728, "walk": a2729}, idle: a2728, walk: a2729},
{"id": "pokemon:wobbuffet_male:shiny", "dexId": 202, "name": "wobbuffet_male", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2730, "walk": a2731}, idle: a2730, walk: a2731},
{"id": "pokemon:woobat:default", "dexId": 527, "name": "woobat", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2732, "walk": a2733}, idle: a2732, walk: a2733},
{"id": "pokemon:wooper:default", "dexId": 194, "name": "wooper", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2734, "walk": a2735}, idle: a2734, walk: a2735},
{"id": "pokemon:wooper:shiny", "dexId": 194, "name": "wooper", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2736, "walk": a2737}, idle: a2736, walk: a2737},
{"id": "pokemon:wormadam_plant:default", "dexId": 413, "name": "wormadam_plant", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2738, "walk": a2739}, idle: a2738, walk: a2739},
{"id": "pokemon:wormadam_plant:shiny", "dexId": 413, "name": "wormadam_plant", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2740, "walk": a2741}, idle: a2740, walk: a2741},
{"id": "pokemon:wormadam_sandy:default", "dexId": 413, "name": "wormadam_sandy", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2742, "walk": a2743}, idle: a2742, walk: a2743},
{"id": "pokemon:wormadam_sandy:shiny", "dexId": 413, "name": "wormadam_sandy", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2744, "walk": a2745}, idle: a2744, walk: a2745},
{"id": "pokemon:wormadam_trash:default", "dexId": 413, "name": "wormadam_trash", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2746, "walk": a2747}, idle: a2746, walk: a2747},
{"id": "pokemon:wormadam_trash:shiny", "dexId": 413, "name": "wormadam_trash", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2748, "walk": a2749}, idle: a2748, walk: a2749},
{"id": "pokemon:wurmple:default", "dexId": 265, "name": "wurmple", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2750, "walk": a2751}, idle: a2750, walk: a2751},
{"id": "pokemon:wurmple:shiny", "dexId": 265, "name": "wurmple", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2752, "walk": a2753}, idle: a2752, walk: a2753},
{"id": "pokemon:wynaut:default", "dexId": 360, "name": "wynaut", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2754, "walk": a2755}, idle: a2754, walk: a2755},
{"id": "pokemon:wynaut:shiny", "dexId": 360, "name": "wynaut", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2756, "walk": a2757}, idle: a2756, walk: a2757},
{"id": "pokemon:xatu:default", "dexId": 178, "name": "xatu", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2758, "walk": a2759}, idle: a2758, walk: a2759},
{"id": "pokemon:xatu:shiny", "dexId": 178, "name": "xatu", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2760, "walk": a2761}, idle: a2760, walk: a2761},
{"id": "pokemon:yanma:default", "dexId": 193, "name": "yanma", "pack": "pokemon", "variant": "default", "generation": 2, frames: {"idle": a2762, "walk": a2763}, idle: a2762, walk: a2763},
{"id": "pokemon:yanma:shiny", "dexId": 193, "name": "yanma", "pack": "pokemon", "variant": "shiny", "generation": 2, frames: {"idle": a2764, "walk": a2765}, idle: a2764, walk: a2765},
{"id": "pokemon:yanmega:default", "dexId": 469, "name": "yanmega", "pack": "pokemon", "variant": "default", "generation": 4, frames: {"idle": a2766, "walk": a2767}, idle: a2766, walk: a2767},
{"id": "pokemon:yanmega:shiny", "dexId": 469, "name": "yanmega", "pack": "pokemon", "variant": "shiny", "generation": 4, frames: {"idle": a2768, "walk": a2769}, idle: a2768, walk: a2769},
{"id": "pokemon:zangoose:default", "dexId": 335, "name": "zangoose", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2770, "walk": a2771}, idle: a2770, walk: a2771},
{"id": "pokemon:zangoose:shiny", "dexId": 335, "name": "zangoose", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2772, "walk": a2773}, idle: a2772, walk: a2773},
{"id": "pokemon:zapdos:default", "dexId": 145, "name": "zapdos", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2774, "walk": a2775}, idle: a2774, walk: a2775},
{"id": "pokemon:zapdos:shiny", "dexId": 145, "name": "zapdos", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2776, "walk": a2777}, idle: a2776, walk: a2777},
{"id": "pokemon:zebstrika:default", "dexId": 523, "name": "zebstrika", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2778, "walk": a2779}, idle: a2778, walk: a2779},
{"id": "pokemon:zigzagoon:default", "dexId": 263, "name": "zigzagoon", "pack": "pokemon", "variant": "default", "generation": 3, frames: {"idle": a2780, "walk": a2781}, idle: a2780, walk: a2781},
{"id": "pokemon:zigzagoon:shiny", "dexId": 263, "name": "zigzagoon", "pack": "pokemon", "variant": "shiny", "generation": 3, frames: {"idle": a2782, "walk": a2783}, idle: a2782, walk: a2783},
{"id": "pokemon:zorua:default", "dexId": 570, "name": "zorua", "pack": "pokemon", "variant": "default", "generation": 5, frames: {"idle": a2784, "walk": a2785}, idle: a2784, walk: a2785},
{"id": "pokemon:zubat:default", "dexId": 41, "name": "zubat", "pack": "pokemon", "variant": "default", "generation": 1, frames: {"idle": a2786, "walk": a2787}, idle: a2786, walk: a2787},
{"id": "pokemon:zubat:shiny", "dexId": 41, "name": "zubat", "pack": "pokemon", "variant": "shiny", "generation": 1, frames: {"idle": a2788, "walk": a2789}, idle: a2788, walk: a2789}
];
export const byId = new Map(catalog.map(p => [p.id,p]));
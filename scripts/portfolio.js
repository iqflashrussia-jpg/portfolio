// DOM content loaded
document.addEventListener("DOMContentLoaded", function() {  

// portfolio

// Animated cutouts: keep original GSAP targets and mirror their rotation in SVG masks.
const cutoutAssets = {"portfolio_shape_1":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTY0IDUzLjMzM0E1LjMzMiA1LjMzMiAwIDAgMCA1OC42NjcgNDggNS4zMzIgNS4zMzIgMCAwIDAgNjQgNDIuNjY3IDUuMzMyIDUuMzMyIDAgMCAwIDY5LjMzMyA0OCA1LjMzMiA1LjMzMiAwIDAgMCA2NCA1My4zMzNabTAtMTZBNS4zMzIgNS4zMzIgMCAwIDAgNTguNjY3IDMyIDUuMzMyIDUuMzMyIDAgMCAwIDY0IDI2LjY2NyA1LjMzMiA1LjMzMiAwIDAgMCA2OS4zMzMgMzIgNS4zMzIgNS4zMzIgMCAwIDAgNjQgMzcuMzMzWm0tNDggMTZBNS4zMzIgNS4zMzIgMCAwIDAgMTAuNjY3IDQ4IDUuMzMyIDUuMzMyIDAgMCAwIDE2IDQyLjY2NyA1LjMzMiA1LjMzMiAwIDAgMCAyMS4zMzMgNDggNS4zMzIgNS4zMzIgMCAwIDAgMTYgNTMuMzMzWm0wLTE2QTUuMzMyIDUuMzMyIDAgMCAwIDEwLjY2NyAzMiA1LjMzMiA1LjMzMiAwIDAgMCAxNiAyNi42NjcgNS4zMzIgNS4zMzIgMCAwIDAgMjEuMzMzIDMyIDUuMzMyIDUuMzMyIDAgMCAwIDE2IDM3LjMzM1ptNDgtMTZBNS4zMzIgNS4zMzIgMCAwIDAgNTguNjY3IDE2IDUuMzMyIDUuMzMyIDAgMCAwIDY0IDEwLjY2NyA1LjMzMiA1LjMzMiAwIDAgMCA2OS4zMzMgMTYgNS4zMzIgNS4zMzIgMCAwIDAgNjQgMjEuMzMzWm0tMTYgMEE1LjMzMiA1LjMzMiAwIDAgMCA0Mi42NjcgMTYgNS4zMzIgNS4zMzIgMCAwIDAgNDggMTAuNjY3IDUuMzMyIDUuMzMyIDAgMCAwIDUzLjMzMyAxNiA1LjMzMiA1LjMzMiAwIDAgMCA0OCAyMS4zMzNabS0xNiAwQTUuMzMyIDUuMzMyIDAgMCAwIDI2LjY2NyAxNiA1LjMzMiA1LjMzMiAwIDAgMCAzMiAxMC42NjcgNS4zMzIgNS4zMzIgMCAwIDAgMzcuMzMzIDE2IDUuMzMyIDUuMzMyIDAgMCAwIDMyIDIxLjMzM1ptLTE2IDBBNS4zMzIgNS4zMzIgMCAwIDAgMTAuNjY3IDE2IDUuMzMyIDUuMzMyIDAgMCAwIDE2IDEwLjY2NyA1LjMzMiA1LjMzMiAwIDAgMCAyMS4zMzMgMTYgNS4zMzIgNS4zMzIgMCAwIDAgMTYgMjEuMzMzWm00OCA0OEE1LjMzMiA1LjMzMiAwIDAgMCA1OC42NjcgNjQgNS4zMzIgNS4zMzIgMCAwIDAgNjQgNTguNjY3IDUuMzMyIDUuMzMyIDAgMCAwIDY5LjMzMyA2NCA1LjMzMiA1LjMzMiAwIDAgMCA2NCA2OS4zMzNabS0xNiAwQTUuMzMyIDUuMzMyIDAgMCAwIDQyLjY2NyA2NCA1LjMzMiA1LjMzMiAwIDAgMCA0OCA1OC42NjcgNS4zMzIgNS4zMzIgMCAwIDAgNTMuMzMzIDY0IDUuMzMyIDUuMzMyIDAgMCAwIDQ4IDY5LjMzM1ptLTE2IDBBNS4zMzIgNS4zMzIgMCAwIDAgMjYuNjY3IDY0IDUuMzMyIDUuMzMyIDAgMCAwIDMyIDU4LjY2NyA1LjMzMiA1LjMzMiAwIDAgMCAzNy4zMzMgNjQgNS4zMzIgNS4zMzIgMCAwIDAgMzIgNjkuMzMzWm0tMTYgMEE1LjMzMiA1LjMzMiAwIDAgMCAxMC42NjcgNjQgNS4zMzIgNS4zMzIgMCAwIDAgMTYgNTguNjY3IDUuMzMyIDUuMzMyIDAgMCAwIDIxLjMzMyA2NCA1LjMzMiA1LjMzMiAwIDAgMCAxNiA2OS4zMzNaTTQyLjY2NyA4MGgtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgMzIgNzQuNjY3di01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSAzNy4zMzMgNjRoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNDggNjkuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDQyLjY2NyA4MFptMzIgMGgtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNjQgNzQuNjY3di01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA2OS4zMzMgNjRoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgODAgNjkuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDc0LjY2NyA4MFptLTE2LTE2aC01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA0OCA1OC42Njd2LTUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDUzLjMzMyA0OGg1LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA2NCA1My4zMzN2NS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNTguNjY3IDY0Wm0xNi0xNmgtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNjQgNDIuNjY3di01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA2OS4zMzMgMzJoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgODAgMzcuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDc0LjY2NyA0OFptLTMyLTMyaC01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSAzMiAxMC42NjdWNS4zMzNBNS4zMzIgNS4zMzIgMCAwIDEgMzcuMzMzIDBoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNDggNS4zMzN2NS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNDIuNjY3IDE2Wm0tMzIgMEg1LjMzM0E1LjMzMiA1LjMzMiAwIDAgMSAwIDEwLjY2N1Y1LjMzM0E1LjMzMiA1LjMzMiAwIDAgMSA1LjMzMyAwaDUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDE2IDUuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDEwLjY2NyAxNlptNjQgMGgtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNjQgMTAuNjY3VjUuMzMzQTUuMzMyIDUuMzMyIDAgMCAxIDY5LjMzMyAwaDUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDgwIDUuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDc0LjY2NyAxNlptLTE2IDE2aC01LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA0OCAyNi42Njd2LTUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDUzLjMzMyAxNmg1LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSA2NCAyMS4zMzN2NS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNTguNjY3IDMyWm0tMzIgMzJoLTUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDE2IDU4LjY2N3YtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgMjEuMzMzIDQ4aDUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDMyIDUzLjMzM3Y1LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSAyNi42NjcgNjRabS0xNiAxNkg1LjMzM0E1LjMzMiA1LjMzMiAwIDAgMSAwIDc0LjY2N3YtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNS4zMzMgNjRoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgMTYgNjkuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDEwLjY2NyA4MFptMTYtNDhoLTUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDE2IDI2LjY2N3YtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgMjEuMzMzIDE2aDUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDMyIDIxLjMzM3Y1LjMzNEE1LjMzMiA1LjMzMiAwIDAgMSAyNi42NjcgMzJabS0xNiAxNkg1LjMzM0E1LjMzMiA1LjMzMiAwIDAgMSAwIDQyLjY2N3YtNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgNS4zMzMgMzJoNS4zMzRBNS4zMzIgNS4zMzIgMCAwIDEgMTYgMzcuMzMzdjUuMzM0QTUuMzMyIDUuMzMyIDAgMCAxIDEwLjY2NyA0OFoiLz4KPC9zdmc+Cg==","portfolio_shape_2":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MiIgaGVpZ2h0PSI4MiIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTAgMjAuNUMwIDkuMTc4IDkuMTc4IDAgMjAuNSAwdjIwLjVIMFpNMCA2MS41aDIwLjVWODJDOS4xNzggODIgMCA3Mi44MjIgMCA2MS41Wk00MSAyMC41YzExLjMyMiAwIDIwLjUgOS4xNzggMjAuNSAyMC41SDQxVjIwLjVaTTQxIDQxaDIwLjVjMCAxMS4zMjItOS4xNzggMjAuNS0yMC41IDIwLjVWNDFaTTIwLjUgNDFjMC0xMS4zMjIgOS4xNzgtMjAuNSAyMC41LTIwLjVWNDFIMjAuNVpNMjAuNSA0MUg0MXYyMC41Yy0xMS4zMjIgMC0yMC41LTkuMTc4LTIwLjUtMjAuNVpNNjEuNSAwQzcyLjgyMiAwIDgyIDkuMTc4IDgyIDIwLjVINjEuNVYwWk0wIDQxYzAtMTEuMzIyIDkuMTc4LTIwLjUgMjAuNS0yMC41VjQxSDBaTTAgNDFoMjAuNXYyMC41QzkuMTc4IDYxLjUgMCA1Mi4zMjIgMCA0MVpNNjEuNSAyMC41QzcyLjgyMiAyMC41IDgyIDI5LjY3OCA4MiA0MUg2MS41VjIwLjVaTTYxLjUgNDFIODJjMCAxMS4zMjItOS4xNzggMjAuNS0yMC41IDIwLjVWNDFaTTQxIDgyYy0xMS4zMjIgMC0yMC41LTkuMTc4LTIwLjUtMjAuNUg0MVY4MlpNNDEgODJWNjEuNWgyMC41QzYxLjUgNzIuODIyIDUyLjMyMiA4MiA0MSA4MlpNMjAuNSAyMC41QzIwLjUgOS4xNzggMjkuNjc4IDAgNDEgMHYyMC41SDIwLjVaTTQxIDIwLjVWMGMxMS4zMjIgMCAyMC41IDkuMTc4IDIwLjUgMjAuNUg0MVpNNjEuNSA2MS41SDgyQzgyIDcyLjgyMiA3Mi44MjIgODIgNjEuNSA4MlY2MS41WiIvPgo8L3N2Zz4K","portfolio_shape_3":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MyIgaGVpZ2h0PSI3MyIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNzMgMTYuMDk1IDUyLjU5NSAzNi41IDczIDU2LjkwNWwtNi41MzkgNi41MzhMMzkuNTE4IDM2LjUgNjYuNDYgOS41NTYgNzMgMTYuMDk2Wk02My40NDQgNi41NCA1Ni45MDQgMCAzNi41IDIwLjQwNSAxNi4wOTUgMCA5LjU1NiA2LjU0IDM2LjUgMzMuNDgyIDYzLjQ0NCA2LjU0Wk02LjUzOSA5LjU1NyAwIDE2LjA5NSAyMC40MDUgMzYuNSAwIDU2LjkwNWw2LjUzOSA2LjUzOEwzMy40ODIgMzYuNSA2LjU0IDkuNTU3Wk05LjU1NyA2Ni40NiAxNi4wOTUgNzMgMzYuNSA1Mi41OTUgNTYuOTA1IDczbDYuNTM4LTYuNTM5TDM2LjUgMzkuNTE4IDkuNTU3IDY2LjQ2WiIgY2xpcC1ydWxlPSJldmVub2RkIi8+Cjwvc3ZnPgo=","portfolio_shape_4":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMjggMjBhOCA4IDAgMSAxLTE2IDAgOCA4IDAgMCAxIDE2IDBabTEyIDBjMCAxMS4wNDYtOC45NTQgMjAtMjAgMjBTMCAzMS4wNDYgMCAyMCA4Ljk1NCAwIDIwIDBzMjAgOC45NTQgMjAgMjBabTIwIDIwYzExLjA0NiAwIDIwLTguOTU0IDIwLTIwUzcxLjA0NiAwIDYwIDAgNDAgOC45NTQgNDAgMjBzOC45NTQgMjAgMjAgMjBaTTQwIDYwYzAtMTEuMDQ2LTguOTU0LTIwLTIwLTIwUzAgNDguOTU0IDAgNjBzOC45NTQgMjAgMjAgMjAgMjAtOC45NTQgMjAtMjBabTAgMGMwIDExLjA0NiA4Ljk1NCAyMCAyMCAyMHMyMC04Ljk1NCAyMC0yMC04Ljk1NC0yMC0yMC0yMC0yMCA4Ljk1NC0yMCAyMFptLTEyIDBhOCA4IDAgMSAxLTE2IDAgOCA4IDAgMCAxIDE2IDBabTMyLTMyYTggOCAwIDEgMCAwLTE2IDggOCAwIDAgMCAwIDE2Wm04IDMyYTggOCAwIDEgMS0xNiAwIDggOCAwIDAgMSAxNiAwWiIgY2xpcC1ydWxlPSJldmVub2RkIi8+Cjwvc3ZnPgo=","portfolio_shape_5":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2OCIgaGVpZ2h0PSI2OCIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNjggOC43NDN2MjAuNGgtOC43NDN2LTIwLjRoLTIwLjRWMEg2OHY4Ljc0M1ptLTY4IDB2MjAuNGg4Ljc0M3YtMjAuNGgyMC40VjBIMHY4Ljc0M1ptNTkuMjU3IDU4LjI4NmgtMjAuNHYtOC43NDNoMjAuNHYtMjAuNEg2OHYyOS4xNDNoLTguNzQzWk0wIDY3LjAyOVYzNy44ODZoOC43NDN2MjAuNGgyMC40djguNzQzSDBabTkuNzE1LTM2LjkxNWgxOS40Mjh2Ni44SDkuNzE1di02LjhabTQ4LjU3IDBIMzguODU4djYuOGgxOS40Mjl2LTYuOFoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPgo8L3N2Zz4K","portfolio_shape_6":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3OCIgaGVpZ2h0PSI3MyIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNjYuNTc3IDYxLjAwNkEzOSAzOSAwIDAgMSAwIDMzLjQyOWgxMy43NjVhMjUuMjM1IDI1LjIzNSAwIDEgMCA1MC40NyAwSDc4YTM5IDM5IDAgMCAxLTExLjQyMyAyNy41NzdaIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik02Ni41NzcgMjcuNTc3QTM5IDM5IDAgMCAxIDAgMGgxMy43NjVhMjUuMjM1IDI1LjIzNSAwIDEgMCA1MC40NyAwSDc4YTM5IDM5IDAgMCAxLTExLjQyMyAyNy41NzdaIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+Cg==","portfolio_shape_7":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MiIgaGVpZ2h0PSI3MiIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTI4IDI4aDE2djE2SDI4eiIvPgogIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0xNCAxNGgxNnYxNkgxNHoiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAwIiBkPSJNMCAwaDE2djE2SDB6TTI4IDQ0VjI4aDE2djE2eiIvPgogIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik0xNCA1OFY0MmgxNnYxNnoiLz4KICA8cGF0aCBmaWxsPSIjMDAwMDAwIiBkPSJNMCA3MlY1NmgxNnYxNnpNNDQgNDRIMjhWMjhoMTZ6Ii8+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTU4IDU4SDQyVjQyaDE2eiIvPgogIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik03MiA3Mkg1NlY1NmgxNnpNNDQgMjh2MTZIMjhWMjh6Ii8+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZD0iTTU4IDE0djE2SDQyVjE0eiIvPgogIDxwYXRoIGZpbGw9IiMwMDAwMDAiIGQ9Ik03MiAwdjE2SDU2VjB6Ii8+Cjwvc3ZnPgo=","portfolio_shape_8":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MiIgaGVpZ2h0PSI4MiIgZmlsbD0ibm9uZSI+CiAgPHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2UtbGluZWNhcD0ic3F1YXJlIiBzdHJva2Utd2lkdGg9IjIyIiBkPSJNMTEgNDFoNjBNNDEgNzFWMTEiLz4KPC9zdmc+Cg==","portfolio_shape_9":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJub25lIj4KICA8cGF0aCBmaWxsPSIjMDAwMDAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik00NC45MzEgMTUuMDQ0aDI5LjY4N1Y0NC43M2gyOS4yODV2MjkuNjg3SDc0LjYxOHYtLjA4M2wxNC43OTYtMTQuNzk2LTE0Ljc5Ni0xNC43OTV2LS4wMTJoLS4wMTJsLTE0Ljc1LTE0Ljc1LTE0Ljc0OSAxNC43NWgtLjE3NlYxNS4wNDRabTAgMjkuODYzLjE3Ni0uMTc2aDI5LjQ5OWwuMDEyLjAxMXYyOS41OTJsLS4wODMuMDgzSDQ0Ljkzdi4wMzZsLS4wMzYtLjAzNmguMDM2di0yOS41MVptMCAwTDMwLjE1OCA1OS42OGwxNC43MzcgMTQuNzM3SDE0Ljg0M1Y0NC43M2gzMC4wODh2LjE3N1ptMCAyOS41NDZ2MjkuNjUxaDI5LjY4N1Y3NC40MTdoLS4wODNsLTE0LjgyIDE0LjgyLTE0Ljc4NC0xNC43ODRaIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+Cg==","portfolio_shape_10":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MCIgaGVpZ2h0PSI5MCIgZmlsbD0ibm9uZSI+CiAgPHBhdGggZmlsbD0iIzAwMDAwMCIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtODkuMTQ0IDUzLjc4Mi0zOC4yNi03LjU2OEE2LjIyIDYuMjIgMCAwIDAgNTEgNDVjMC0uNDUtLjA0NC0uODUyLS4xMTUtMS4yMTRsMzguMjU5LTcuNTY4Yy41NjEgMi44NC44NTYgNS43NzcuODU2IDguNzgycy0uMjk1IDUuOTQyLS44NTYgOC43ODJaTTgyLjQyIDE5Ljk5NyA1MC4wMTMgNDEuNjk0YTYuMjQ1IDYuMjQ1IDAgMCAwLTEuNzA3LTEuNzA3TDcwLjAwMyA3LjU4QTQ1LjI0NiA0NS4yNDYgMCAwIDEgODIuNDIgMTkuOTk3Wk01My43ODIuODU3bC03LjU2OCAzOC4yNThBNi4yMiA2LjIyIDAgMCAwIDQ1IDM5Yy0uNDUgMC0uODUyLjA0NC0xLjIxNC4xMTVMMzYuMjE4Ljg1N0E0NS4yMiA0NS4yMiAwIDAgMSA0NSAwYzMuMDA1IDAgNS45NDIuMjk1IDguNzgyLjg1N1pNMTkuOTk3IDcuNThsMjEuNjk3IDMyLjQwN2E2LjI0NSA2LjI0NSAwIDAgMC0xLjcwNyAxLjcwN0w3LjU4IDE5Ljk5N0E0NS4yNDcgNDUuMjQ3IDAgMCAxIDE5Ljk5NyA3LjU4Wk0uODU3IDM2LjIxOGwzOC4yNTggNy41NjhBNi4yMiA2LjIyIDAgMCAwIDM5IDQ1YzAgLjQ1LjA0NC44NTIuMTE1IDEuMjE0TC44NTcgNTMuNzgyQTQ1LjIyIDQ1LjIyIDAgMCAxIDAgNDVjMC0zLjAwNS4yOTUtNS45NDIuODU3LTguNzgyWk03LjU4IDcwLjAwM2wzMi40MDctMjEuNjk3YTYuMjQ1IDYuMjQ1IDAgMCAwIDEuNzA3IDEuNzA3TDE5Ljk5NyA4Mi40MkE0NS4yNDYgNDUuMjQ2IDAgMCAxIDcuNTggNzAuMDAzWm0yOC42MzggMTkuMTQgNy41NjgtMzguMjU4QTYuMjIgNi4yMiAwIDAgMCA0NSA1MWMuNDUgMCAuODUyLS4wNDQgMS4yMTQtLjExNWw3LjU2OCAzOC4yNTljLTIuODQuNTYxLTUuNzc3Ljg1Ni04Ljc4Mi44NTZzLTUuOTQyLS4yOTUtOC43ODItLjg1NlptMzMuNzg1LTYuNzIzQTQ1LjI0NSA0NS4yNDUgMCAwIDAgODIuNDIgNzAuMDAzTDUwLjAxMyA0OC4zMDZhNi4yNDUgNi4yNDUgMCAwIDEtMS43MDcgMS43MDdMNzAuMDAzIDgyLjQyWiIgY2xpcC1ydWxlPSJldmVub2RkIi8+Cjwvc3ZnPgo="};
const cutouts = new Map();
const ns = 'http://www.w3.org/2000/svg';
function svgNode(name, attrs = {}) {
    const node = document.createElementNS(ns, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
}
function syncCutout(img) {
    const item = cutouts.get(img);
    if (!item) return;
    const {tile, svg, image} = item;
    const w = tile.clientWidth, h = tile.clientHeight;
    if (!w || !h) return;
    const style = getComputedStyle(img);
    const iw = parseFloat(style.width), ih = parseFloat(style.height);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    image.setAttribute('x', (w-iw)/2);
    image.setAttribute('y', (h-ih)/2);
    image.setAttribute('width', iw);
    image.setAttribute('height', ih);
    image.setAttribute('transform', `rotate(${Number(gsap.getProperty(img, 'rotation')) || 0} ${w/2} ${h/2})`);
}
const resizeCutouts = new ResizeObserver(entries => {
    entries.forEach(entry => {
        cutouts.forEach((item, img) => { if (item.tile === entry.target) syncCutout(img); });
    });
});
document.querySelectorAll('.portfolio_shape_container > img').forEach(img => {
    const asset = cutoutAssets[img.id];
    if (!asset) return;
    const tile = img.parentElement;
    const color = getComputedStyle(tile).backgroundColor;
    const svg = svgNode('svg', {class:'portfolio-cutout-svg', 'aria-hidden':'true', focusable:'false'});
    const id = 'cutout-mask-' + img.id;
    const mask = svgNode('mask', {id, maskUnits:'objectBoundingBox', maskContentUnits:'userSpaceOnUse', x:0,y:0,width:1,height:1, 'mask-type':'luminance'});
    mask.append(svgNode('rect', {width:'100%',height:'100%',fill:'white'}));
    const image = svgNode('image', {href:asset, preserveAspectRatio:'xMidYMid meet'});
    mask.append(image);
    const defs = svgNode('defs'); defs.append(mask); svg.append(defs);
    svg.append(svgNode('rect', {width:'100%',height:'100%',fill:color,mask:`url(#${id})`}));
    tile.append(svg);
    cutouts.set(img, {tile,svg,image});
    syncCutout(img);
    tile.classList.add('portfolio-cutout');
    resizeCutouts.observe(tile);
});

let portfolioShapeArr = gsap.utils.toArray(".portfolio_shape");

function getRandomInt(max) {
return Math.floor(Math.random() * (max + 1));
}

var randomShape = 0;
var shape = portfolioShapeArr[0];

let shapeRotation = gsap.timeline();

var getRandom = function() {
randomShape = getRandomInt(11);
shape = portfolioShapeArr[randomShape];
shapeRotation.to(shape, {rotation: '+=90', duration: 1, ease: 'power1.inOut', onUpdate: () => syncCutout(shape), onComplete: () => getRandom()});
}

getRandom();


});

// SourceCraft: render local HTML5 banners as inline iframe documents.
(() => {
    const pending = new WeakMap();
    const root = new URL('portfolio/', document.baseURI);

    function loadBanner(frame) {
        if (!frame.matches('iframe.fancybox__iframe')) return;
        const src = frame.getAttribute('data-banner-src');
        if (!src) return;
        const url = new URL(src, document.baseURI);
        if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)
            || !/\.html?$/i.test(url.pathname)) return;
        if (pending.get(frame) === url.href) return;
        pending.set(frame, url.href);
        fetch(url.href, { mode: 'same-origin' })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.text();
            })
            .then(html => {
                if (!frame.isConnected || frame.getAttribute('data-banner-src') !== src) return;
                const base = document.createElement('base');
                base.href = new URL('.', url).href;
                const tag = base.outerHTML;
                const head = /<head\b[^>]*>/i;
                frame.srcdoc = head.test(html)
                    ? html.replace(head, match => match + tag)
                    : html.replace(/^(\s*<!doctype[^>]*>)/i, '$1') === html
                        ? tag + html
                        : html.replace(/^(\s*<!doctype[^>]*>)/i, '$1' + tag);
            })
            .catch(error => console.error('Banner loading failed:', url.href, error));
    }

    function scan(node) {
        if (node.nodeType !== 1) return;
        if (node.matches('iframe')) loadBanner(node);
        node.querySelectorAll('iframe.fancybox__iframe').forEach(loadBanner);
    }

    const observer = new MutationObserver(records => {
        for (const record of records) {
            if (record.type === 'attributes') loadBanner(record.target);
            else record.addedNodes.forEach(scan);
        }
    });
    observer.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['data-banner-src']
    });
    scan(document.documentElement);
})();

/* ============================================================
   recursos.js — REGISTRO DE RECURSOS RETIRABLES (0.8.0)
   ------------------------------------------------------------
   Efectos de sonido reales CC0 de Kenney para el tema
   clásico / acciones comunes (tanda 3, 2027-01-02; detalle
   y licencias en LICENCIAS.md). Cada entrada lleva ruta,
   ganancia, autor, licencia y fuente. Van incrustados en base64
   en este archivo (la subida a GitHub es solo texto, como
   el arte y la música de los temas); los MP3 originales
   quedan en src/recursos/comun/sonidos/ como fuente local.
   Quitar uno = poner su entrada a null: el sonido
   sintetizado de sonidos.js vuelve al instante. Los
   sonidos y la música PROPIOS de cada tema (zoo, navidad,
   rock, coches) no pasan por aquí: siguen en sus archivos
   perezosos de tema y mandan en la celebración.
   Los huecos null son ganchos futuros (error/fin de
   Práctica, música clásica con archivo: hoy arpegio
   sintetizado, apagado de fábrica).
   ganancia = fracción del volumen de efectos del jugador
   (archivos normalizados a pico ≈ −14 dBFS).
   ============================================================ */
(function () {
  'use strict';

  var DATOS = {
    'poner-x.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      '7dL8z0bS9pfox+ifdmJtM6dqpN+qEd8qvJqind/Jdv3Lr/+2evZyMxSqcXVClQYxkoJFURuzsJspVaIGs4wWFAI3AViACbW5jnj/' +
      'raRb5R49vQoKAJ1xeJADgNvM3JuADLS93KfPCHq7wGGkUGV8PPmAaOX4yC1/Jd26/9btr0ZHvWrKclFbQ7SZs/q6aU2psiO/Onfd' +
      'HoZzN1Ssz1H/rr29TcVqNm6iomYtoLs5D4grLSx0hyRiM412JlxC+xIEutUgARCIjkpBlRWc9V6kdHSD/Nc661q1ap6czDJdarz/' +
      '+2DEDwENNc8AoeSnwUkJYEhnmSDNmOSkqkt7rvlMxhy7UQN+qPTp++v7Xp6/bVzLrfT/5HZl2Smvb/ZP7cnpXZPJ03R1d1N3OpFc' +
      'TcaOq6kKbisVMRBrCRjuGmjgDliIDSpLPFS1qALU/WVcdpdABMJZRH68dxT+RydQhI2DwDFqNFTISArSQVS0BdEiMWMj7xUBYSKr' +
      'MrnSWtKsl09T2Ff5b/lv7WYa1nXiENCKIiMFWABCxVJNYqWGV5eV6oaUadRKRzEBICUBfzoDY4PGZbjSqypYZGhobIEcJ0mkkuGX' +
      'f9QuysVFsWF2YqLf/FRRupmKijf/xaoWFxVgqKizdfW3/0D/+2DEKQPK4F6+JL0nEAAANIAAAARUUFsWFUxBTUUzLjEwMKqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=',
    'poner-o.mp3': 'data:audio/mpeg;base64,' +
      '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',
    'seleccionar.mp3': 'data:audio/mpeg;base64,' +
      'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYzLjE2LjEwMAAAAAAAAAAAAAAA//tgxAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8A' +
      'AAADAAAEFQB/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3/AwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD/' +
      '//////////////////////////////////////////8AAAAATGF2YzYzLjI0AAAAAAAAAAAAAAAAJARKAAAAAAAABBUNCgG+AAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAA//tgxAAACxyRQFT3gAImm2lzNYAAAAEh6yFnXGPwbghAhguAuZO1HPAeU/vv/+7Gh5OCcGgoImbx7+94b++6Zo3lvFvE' +
      '3FzLmo2eJSlKU1m9KPHisVisZIj/KAgCBz9QIAgD/1g+f/4P///8uD4BAEcKYAQACvcgIBgwgFBTj4wdTmhKjWIYsrKEiqtrSmHM' +
      'ltXu1Yz+f3GkpdkRXqQVgWIUvbdnNNbXwWIb8zUfcI7VTGWGiL+qLPne/6+HdUjWXfRaa7rJ2JJf5/XGud+nrV3Aae7tbLj7yrL/' +
      '5XtY71KI7DsocBw4al2W7upcDUDfy4iPYOhrQeUUAF5AAAEA8DDrXYFm//tixAaAjujzN52XgAm7HqTRl5W4mBBeA2QE9m8lTpNO' +
      'lXH1q9+dw36cIUQpmiKesGvhuZ+F+JCcAhRJj+HWqxByHOW8NjIwtytTrw5jSVyudsSud6ha7XEfRvm+65ltSlYEOkaC9rv+1vb4' +
      '3vP/t///f518eLF/BOPMEcp18MEAJwAD7LKHklkraezVp1AoLArrQ3EYkxKxOR4rEzViVqimQ9VOQQl4R0TUXFkUNdq5TsJDDiLu' +
      'LEtSKZPFuTatYm6/TrqNZrZDpq9euCmKJMgDB4xqsZyurRIxasbmLTq3qXZNBbDoiEg8RPv/6wIACBJC/BShIQ1IhqNYi3KEUmSw' +
      'JAkKmv/7YMQMAo0ggRqnpMnBcY+PBGEZyLWIiZq4kIpQkRsAos1GkSJmMaTDI0PAFHY1V5nHmZ7HEiUhI8HSoNHhK5YKoLA1EQdW' +
      'C0qCqgVOxFLHoarG1nYifDu329QNVnYldBmWPRE+GlETjTiyj0FhQKDCQIWIJkBD/SSJxooDKPIJpInGlFmHmM7OzteInGnFlHwH' +
      '3ahUVFRUx/1irPigsLCyAELCws3wZCoqIwwPFRUVFhYWa////1ioqK/FhYWabULCykxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==',
    'mover.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      'J8HcapMk3MiDP3q1La/+/7wu4wy9imygJc0AuDz8jQjSYwrU9kvsSinsV2ypv+rf///9kF2KoqAwCig8VOIiJX/640YOiwgKzUpW' +
      'QqJrmBRtTlTi1e7HwtoPIOgZAwSKkf1NezP/tspFUxhXhP06wJZWyswupiBIjyVrUTpaYrsUcTjmEELMi7a70v2tyoS76GHKwNBQ' +
      'YUFA8Lsu1MWu+q5RHe+ha6cX+e5ZV6dPuae/7qiqpSA2wFEAiXZJo04CAhVYBO4NSzbIm1u9Tw1/iX4lO/iJ/yp2875U7rBU6JX/' +
      '+2DERYAL6O72BrxYQOCCXzQQiAjCL03nWQ0jZI3/ErlKODMqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DEcYPASAIADQAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DE' +
      'h4PAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2LEhwPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxIeD' +
      'wAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpM' +
      'QU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxIeDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxIeDwAAB' +
      'pAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFN' +
      'RTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxIeDwAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tixIcDwAABpAAA' +
      'ACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMu' +
      'MTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMSHg8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMSHg8AAAaQAAAAg' +
      'AAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEw' +
      'MKqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMSHg8AAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YsSHA8AAAaQAAAAgAAA0' +
      'gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DEh4PAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DEh4PAAAGkAAAAIAAANIAA' +
      'AASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUUzLjEwMKqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqr/+2DEh4PAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DEh4PAAAGkAAAAIAAANIAAAASq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FMy4xMDCqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqr/+2LEhwPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxIeDwAABpAAAACAAADSAAAAEqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqq',
    'bloqueado.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      '5iUxQKigkky91H/oJLGqaZTuAIeD+d/WWVqAWKZfjvWXbkNLmvZVef+hwOH3PlCzDQdj4ZmKOJMbWvyhbEtT+4NVu/7mfZ7Lv/va' +
      '5p4hCsXvMu63Ue99habP8Z5TE/A25IzCJ/OsDi6LvOSBQGzZeFWQRlJqRswlRqRXM/ylCgZiqgRBcgp8EFpGRPgjRgn6JkQ8GpEC' +
      'vU9bKFnGzK60WWj9k2JUiOKjSPb/+3//3dn6zPS63mH2KuxlBAZCYzrWc6m86sHw6hdOV7kpSODBuDSAFMpoTii1dmqQu5MVYdH/' +
      '+2DEEwMPKJEKTemQwX2PYYmXoogIk0OM6yGAGVyzHso61sAvTWCWoSeWW+o+QAIpVs36ccSBiWq939s0TntE4kPa1AqhU7TFopjq' +
      'BELzhrSP7ehLsfRQlHRw3Qs6G4oB2ViN6AKp2oAAZZE3z+xyfisqm6KOLuguBHGYaxpm7QAIqckJMi5ziu1HZyAXjAgYQDFG9xhq' +
      'FhVx+noJkxunzbEo7B4RlaUX4k1iQSJB0iNIgK9r2Jb2f/d913H+rct3//p/8s/w4gBmucvEqMSUHI1DUPZIMzxWpXbZtEfGIlBK' +
      'CxUlSdifVhMwWIAwMQmpaJI04osq4diyii4tnYsoosEwiKj/+2DEHoPKNILQRjzSAAAANIAAAASgkfiv6xUWxYXZiotqF2f/+Kez' +
      'WKVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=',
    'ganar.mp3': 'data:audio/mpeg;base64,' +
      'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYzLjE2LjEwMAAAAAAAAAAAAAAA//tgxAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8A' +
      'AAA3AAA5JQAJDQ0SEhYWGxsgJCQpKS0tMjI2Ozs/P0RESUlNTVJWVltbYGBkZGltbXJydnZ7e39/hImJjY2SkpaWm5+fpKSpqa2t' +
      'srK2u7u/v8TEycnN0tLW1tvb39/k5Ont7fLy9vb7+/8AAAAATGF2YzYzLjI0AAAAAAAAAAAAAAAAJAZFAAAAAAAAOSXw18+DAAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAA//tgxAACCSQlJGS9gIGQBmLatGABAJSm0JBAJIHIwoeJOGGFZYxxuyxY5QHwfB8HwcBAEAQBAHwfB8HwICAIAgGAfB8H' +
      '6JQEAwD4Pg/R/gRQY/lAQ///wQwQOf/3dKBkABvE/CRkZTiOMQYHNJFNKEWUFCc8pqugcGRWD4rL0QQsW/TN/////+a1jWDDeBSY' +
      'FBVItQUvCTAqGKCxgqEFBQKCigUGCgoKCgUFBQUGCgoKCgUFBQUkFBQUFYiiYqpr980qAAAAUgQAJ1SDHocDgRAAAaoNAfGFMAgY' +
      'PIMZgWA6moMK8XaedS8wMwCAcCwCgBE7WOGDwCkFABTAFCHMCENd5cT///tixCEAFXTvJ/ntAAnpmuZLuaABQiYCCd4wgw55vlQP' +
      'RmyDE4ARnDBG8LG/OW9AYE2adNY1IJIYLACUD///jAIyg5jit5ZMw4R51nPUuT///+fzz7yu/a52ktLlLL/////t28rEv7xeD9NI' +
      'b6zEqX//////Dn1KTDP/3GAMUB9gJDGAwQY3YBmDwmfDGYKDJjxFGlgMUAyGwYBCqARoGgwCDQXcduKKpwY0ZmkZUiU53xsQzDuN' +
      'qNujF5LDscdCSS+W2p6dsS6aylOFNdvU2davKaluluVpTX3laq2K2eH/+N7f3sNb5zWf95//luzW7jvHfcalN5MKARwBoBjAQBzD' +
      '0tjdF//7YMQGgw6coyZO7G2J1pQlCd2NsTDD0IjA8MjH9jDhYClDyQHwwKDB4BEJZjapJl2CaAwUAzJRo6qJAwSUGQMDUiTFgwve' +
      'kLKFFae3OJHQxBkJlLdHTfVh8GRDOrcfd+4vf/L8MdnR/5AD+wrlGkOCppp6zTvkBuZAqIO0AXgFABtgMBQzMgUhMPQVRgMWwPKQ' +
      'gWuIADMKwuW+YIgIaIK8ZagAX5VvMsATu1ZCWZYRgkVZSJAaYoGBIyYoUKW1miDwuDhO8gu054G7xcoC3ISsnKsQetM+ln5/7G96' +
      'CFkhF555tUqllDGFikTuOC7Wvks7GgLwAiB7/AQPmGe0BnyCgSYlwP/7YMQJA05QoShObS2J6xGkRd49OZ6oMopgISmFhoDASYEC' +
      'hrf6GfBAgDhABCDmBMiGTARIVCy6a0YsJFIJITKnEtE7qwZEJJLXVoNorYxmG0om5LziO6+k8+Syk1jj26De22ccvG4Vt1V6xHa3' +
      'e9nG79PBHbCUAk7qT5jpRZiYHBiQAJhDdprIG7XjCIEjCAtXwYgEpnuFnagCRBYRAlOs02NWMGChAWlJg+YCBAyCDCoXMRDY8u4C' +
      '3MAImlzizsVBRTWGbZXrKq6X5kEBvdVZWdgJarEp49Yb8IAWtNwc6lzetPm89YN/PxHzuoUN5yoAsAHgDUMEAxmk7tGOgeg4PTEC' +
      'b//7YMQKAQ9ApyRO8WvB3BalHcxCkDBYKSQC0FwMaUrHRKYr5ZmAYiMAIagZCGoBU6pisPhgFFg2lEm8SBQwWRD1RzMJAdrzTwwI' +
      'R+NGHARF1KndZc25CGTFYKi9DGZArVu5LqnKS2w4Zn7M1dj73+rMzddTDm+s8PGNiYAApQABoBKrmABIe0zYUJBMAjDUtM7hstiN' +
      'DMWRCZpgMDmOpOabBoYDFZDGAVM+j9UQqD4CFgWiLDjMxGQzS4fIgEzlEAOKzt3jKGXypuUxRkExoGtt2wganoqXCr+TCwGyxoay' +
      'U2exGmzuqy9bUEE2dNmN6jQkAOAEvi+Jg2Gh6CxhocmhwjMQ5P/7YsQJgA98jSBO80OB2B5pKaQyZ87SGwqHjLoeMelVA0wGEjb1' +
      'yOdh4SCIJFg4ADJCGBoTDASDQYBhRgQRZkiFGQCH3tMeRICq4DEQgQgRMQGTbWk02HFeCAeAnr5VY0tOYpIOhc/EreCwKVtjLO32' +
      '//7//grNo0aSPizPLwCAoAFK0Ak6DhyKpgZYRnZohPJh7WIu+dLHBUc6DXLEubCwtdSPj75QxJhgBWiBANQRehp9DW9Je/ivg4iq' +
      'l5f3uF8eCx0SdMoSCIeJ1a9GSB5Aefg4DAD4XlowEA0VjgPh27/rKr/lgzP73xl9hwqCQ5TNO/eAAAN3gAQBNNUHMgtTjwQxAED/' +
      '+2DECQEPlPE27b0wydoUJYnNFekwQYC7I7BwqFAcu5PGFmJiwMYkBJQJjDoIvEKK6SKFux3uY7ARhlfMyOW4SPcXsFllgFphmhI1' +
      'nrNVdxkatVWOVKMf0QWInqrImt6CLNR2sVfFYfV2NyYVYkrBadyRComUWFTS2vVKmlu2yAVgJxOyqsZSOglLzGwBMOQI4f0jXwyM' +
      'UCIVB6AYcAQQpDCoeNUvMFE5K8xiMx5QnGCVokThgpH1vTAGzVAUfK6RSV0ORpuSqDjTrA4eUWZTGIcbPTWYrZvbeuXTtkGnRWat' +
      'd2izq6VIMkJ9Jh1kO/nZ8zjtexMqgAAFJgARAbpEoCaSfgv/+2DEBwMOvLMw7ZhaScwUpc3NqXhnAw6YZpHa750wmBAwqCAID27G' +
      'QmgAITYfxZLrgIOS4ArUw5D1MBDaCV/CUkjm3IxoyXJL6RBKsRSFh5JO6D/S9ZEH3VL6n6n2EZaqrkyNMIIZJXGPmfJx2y98lEwb' +
      'ptRdboHCv7Z2uAAGUACwCmWBGzoUcDCSRBhN5GfLiY7HZgUAhAhEQoYaOtoUETvvlLlohiAq4BjaKTAqw6pUZWSo7GQDjrIFGJxw' +
      'GtHfbAKg7TYLuF7JY2ZqLquFkrKy6V4dya3O/NixMaeAvoktLJZ/5d4o0XFVrfuWT9OAAACtACJStoNBDi/Qz1QMDDjHbg//+2DE' +
      'CoGOXLsu7aBaAcETpYnc7NKiqHyowURMHAzCxOlCCgw8KNR0mzuKHFwcMGCHI8NpokxUsEz5tzTAdPlO00edB1y711cb+w9OI/vJ' +
      'Svdagmq3EMLLHcZyK0esiZiOQof0+VBcik68clcrpjNRJ2uTAC9npBAAGSEhA5kRoejBEKDIBMgatTGG0USJRmPITBmNes+sgFFC' +
      'dphioJATirAK7rjo2aiOjgAoeatGoCX4dMv6rS88pCwPF331FMqZWYOGYYv00Vfa1Uta1rDL1l03/hq1nNY/3f/Xl0RVnQ3A9KqA' +
      'AAAAZ8AIFgMRAxur6GjoOKxEjizANRheQwoCAohDAUD/+2LEEIEM8L0zTeSvQaqYpt20GtulgTLZJtnsUZImjLMRYfprKmuZdQyT' +
      'mBtgCtixpisQAw81yhWAtxPCvT5N2fvt7DO1Z1qzMsCirskhRX8bbZaP9x54qtsyqAAJ2ABNQLgbQxQUNcIxIKMIKzAItXKizJBQ' +
      'PbGWqBwIaQkqsY2vWGiqIvrBbDlhJW5REUznGxp4YyOD4W8qgDli6ITYTARu/J2ynlEkB4VtBsjsxm4+Rv2LK5NFTynzwbHtcMTi' +
      'H9j0vp7VAClsATLStCoMAp3O7K4xqBiFub6yUWki012ANZC4lRwFbi76eia76FABTcEEyLOglZIWoKs7F4viNhVhwbWL//tgxB+B' +
      'FO0dOG5p5ZGgIamxh6F343q/tz3ehnwoGZ4TJmjCh6mZESo37xyYHT9SFsRJL25C1chGkPPInjRQkhC0PNx4X8+EYaERsVEjahhc' +
      '0gnz7MVFKNKMa6U7aW1DjrdKymHqIXjkX1W1Ki7nRniRnsfpxfZme+4l41VUgB6t+Ba8dY2MaUDRyGGxRwg8rGypDaqBT52FGWM/' +
      'HiHNh+j8meTM+G8maKZlpTGmraKN6/3jzFh0sSlJezokc2v6w1rrX9RcXzYxUueYmIvcIEOGWYzs2o2KuFhsVMHusqdGK0VsF2rA' +
      'AAAAbvwGrzmzSTzGtlekJMyKoHSzaiFWOq1RDg1g//tgxA+CDQB5PU09MomTmWgdpY7bFKWUn6TPc4LCZcpQBosOKZDgKiEsAWCb' +
      '6RYOc838ZQHAqL1UdkKOqCNKElfwLC2gj/zmIz4O4tqcKiCt/wOE+bkMyhZWyfv+oiAAyUAK1s0jZhRRiGa5iqFMDFMtxLoSmFRx' +
      'yXgHi5UCEC+gY8mjF1tLXo73XV5HC4T+y+IGMLNpUOjuNTC1CYqichB+oRr9tkb3V/qkQC9bkXGMWclpWHkbVLLndmBxzv07OmYr' +
      'wABAFNygBXzO6hkigfOFh4WDjgsCJAcJe+BIMWrBrTI0c9PLKk9HTh9JLsy/cE5YEg5u15zi9uBpR0s/pGJPdvTq//tgxCEADOyn' +
      'Q01h6ZGfFmdpp6rLdbNwRXwiL7YHJMlb95Wc6zjnYXqm/rFveuP53reoL5SHQ2sFfVAAAAARkACSStrcjV6D+YkBbYjHyjc2h4nB' +
      'a107GS073qqHIPqD5OshgvsOQSCmaEjlYpwIGYvWbuZwI7cbQllYMd6aHnzTFsimoTXlw0EsNY8ZXVGYZAtvnWr7PQ0vRH+5QWsF' +
      'O5+uqgAsC7LnMNWyjzo8ABxgg8aKXGIvJh4UyUiACUQUsZkDil7yd+UYfxVEWA0yDMAeHGqr0T5fKnDCZ8pWsAFQ2FWm+Z2qxjE5' +
      'Hm61pGkUD2gBQQyNlGb1nczLjAGH6r+/i30T//tgxDEADLyxMk2kuFGblmbpp6JYwBG/LQABAAG/wA3kikB6WJ1WRIAIHhly5qtp' +
      'RNjCFxKESelpEuGTpoEjdkWFmJgpkBAd1ptGnj2AAOp/TMBPGPLBcUCp3sIr7ST51WxZG1nA5xYRJFYaa1uAJfrNfXu+zkDrbn4q' +
      'QPOdm6qgAJAklO2xgEyFcTKhqMCuHAfdECrfdVuEneWWYtBaqYc46CnUji3aw3ZrBOb7gQMVcIbFu2pdvNECNWJRiNBFoxUPXsHd' +
      'sNUSUIw/f1cpb9tccd0MfDI7t7j3uKiXpYhMyoiHiHfPJgAAAJl2sAsXGAC6wpIimCwhmRWWQJsHEAVEEQVi//tixEKADPTbU6w9' +
      'D/rAJihpvDy7eBmckYKzJJlYKJwLOR2lmhUglHnY/KY7IpANGmZ36PlvVAqRzvBbn+4MeI8VZ+KknRqoeYhcz5O66HCAi3l1NM3l' +
      'ETU20YlzQP9EMb0UYtBvlApSfDxTbCZh/pw6VEqDKMVDES5NzyjVs3Va6UT8rKHdAUKdkj9tfQpaR8allbJW5hdM8R+1SyPZM0vR' +
      '6+i2QA09wAQAAFyUBz2m20bTNYLkJrGIES4mXqHKymGIDa3J3SSba0ZKbbzDcXliCkY2BLHgfjlAegen8MQFAe6IQPvVmi1AIOIz' +
      '+x4IIiSMtURuaV20E794kkfZHkmc7jbNKv/7YMQvAg0U9UVMvLCZjhxoTaKPEhhJYgYUykf6iXVAAClgCF7y6CgczCoFVJI1QzAo' +
      'y18iF3K7xRWleVW5R8xrp/KtA68ZQKTZoZtxXar1raFEAWoiWrbetzV2QB0ecSKSgwYNwP7oPym12QhNnIcmCL3/7piTAzda7MeB' +
      'GAVrbJaVqoAAAAATgAbPDFsGtD+gjnCRCpHDoBYGUXDWZvYDYEspgjD1bUEJpq8OxbBf2DEh5HOSN+6GXalgXC08ih8wCUeb1eam' +
      '3yBEjQYaXkLONrEMdVx1qF3weW5dVYC7fejJrerVVb/7fG9Vxl5bAqsfAAAATgBA5Q1eRjAQDmMi/DAS8//7YMRAgQ24zz1NGXgZ' +
      'zJ2m6beXCCYhMhRTKa5C6DWElxyANUrUxBwclQAHieg22tASASqGjyc/q8VBFFHXmF1mAgz4v23QAKgYlOzauvVAsO+BT4sKE+rG' +
      'n56gjqZ94uHL2K34UBNRSMxb06EK0pWro8/irYAAAAAB4AZQ7r7GIrxwn+aIEgghC5gMjIjIChYXEzkGgaECVT3jRY+xjbeySVXF' +
      'qKjIFhnojKHblUKzhgSrKYPlAeaGqe5QsYhBNXUBNPuIPPwttAJXd92z6n++tUtqzvUl3PC2g2AAXQAqF73EDAQzPNEr5OQ0syMm' +
      'IjEYMWVV3wQwYwcALyl1C7o6CmBrSf/7YMRIAwzMnzdN4XDBj5OmjbY3ADbkwE76Pw6Auti2sNRmB+xhPuZk8+BAN7Ksrwg57AWV' +
      'QgaedZ2tHciAUR010ys1umv7Sp950p4gs/tVBBVsw6JoM3m9DGaLGZj4RGZ0CYWRxiimmXQGYABgWCxgsFBYQhcSCAYSbwwAOmMR' +
      'YQTidZAeqcsD4YgPOocsVoynL9QoBBRVAaitpi6eCh+nvwmNNBeScp0UZdEJiXzVJzFZCAezfr1I1M3uqiZrKyhYY7Uz/+RAAd+A' +
      'srIL0EXkbmCWs340w7s07s1Goa7KIMaWsqgmLHVFkZjnFp6Etd7qvwnqRAU6LKCQGdtbi8PpMy1x6f/7YsRagw7oxSoubO3B35pm' +
      'zawheU5ITydLLlJLY1rJlXK9bDlQZhgRrTifgiEnukSgcCnxNxPT288cI0QQKUXfcEZ+GGBEPwE/A/w8/CAqgAAC7pAhkhUyIyUV' +
      'NTkDlscQiQyPAAXALYMAJmpK0yTs5f5N9grWTCwh9AMMTVFALVEaWjCMKMYEV6t1kD6KbXNtGBwtRS/WL0/nOk63qSa8rlBeTrpu' +
      'gvJ8VbJ0IRR7oQliXaUh5rCqQ1WM6FAmRlFqHYLMGKQguRcjtIwa6VJ0X1UA3wGofJex8kQaRbS6G+SYfpEHkNwxkMfmgYxx6qY1' +
      'FUxdsiqaFRL9k1RNq2VLLxEqofb/+2DEWwAYgVc67b05Ea0f6XWUDxJJaXYaio03FJpg0QsIk4AAGQgAU5aAyaO9Y4YVwBOftmBe' +
      'Qv+XIIy14JKv3JorRTbWa5glowtass+lsr0lnazjVmY58tYDPc+vT9t9yBUZEkChuUhglIlQ/ejdKBwarJp29BU7ud36frRBr5fK' +
      'Tsml75spkKNbjLSyKtAEBAQSkAYu2k+xcyLYAS4HCwVwiQ+MJg9NVcFxGnNPb28mhNmKqq/lUvoIBkCWqHKrKoZkDx8uRIhCO1R9' +
      'lgMJMUfRembuI8y1S3sy4Dl+hhZ11wDHLUFWD8R3bR/kweH980BEIg6JVNHlHWzalPp7cAAAAIL/+2DEOwAOKMdBTSW6EeAZJym3' +
      'qwjuAdaklZVKDaUQ3CCTNQZC5uNAphKsLeTpwApewUQACZ8GBcFxGUUOc5ZC30XWpusgMMYRXZO8rlyew3UdA5xp21HhVXVbUZ21' +
      'EXZsjxsBa6+MwPp83ykhp2RkKMJQ33Qm7u0Jw97mvehZEhx8oy3k25DF6oAAAAAAAX+A6DMY8NADUBTZc0oRCQEAQHADIphb8+cS' +
      'XRGk32cRNE6HxAjJr8hpnifpS5DsEC8pLKXlkMjpo0wDOTWIbMGOddjStFYhL1bzDWXet0x8U+CTdc65M8z0flAFX6ei6unkD6fM' +
      'Z3fXAA5tXRkVwzXGfxjg7DD/+2DEPgHNvN09rT1YQZQY5yGmFwjEngusJDgSrjEvUHcERgFkxMWGukY5QHbozk+zWnshoHHpfSwH' +
      'CJqj0/qX9PL9MJAQGD7o9EYbldJMQVRsc7P72IZLdToIj6b6OjzAQf0l4kRWiWPPgRUAAKgBzbUgMOJxVtClmZILmCF4BYTIRg0h' +
      'uA7UponOHCCYxhgYGLKGCwZkBs7wQKh9+HhYE7sFi0SzcZPDKj1JMS4SGOXJJtPQ0Bx3IpYrwXAEExHC0uHtikw3ur3WCBtGtUGD' +
      'C9Fpz0ewB6fd6kejXsVDumAAAzAB8tYmIlJoi2DZAKAYYPgY4Ea2YA3FHe+j+jQOzVZwsCT/+2DETIEOiN0wbejtwaAWZp20q0Cu' +
      '26IqjwtuliIv2mxGEGY9MTHKuNPbLtTM3XUSMRG28rQvOAIdxw1izbTqUMy6sPFj6PPNV6MvPfi4ECgSRzaiVYb61cgAEiSDHdtw' +
      'OzNJ3TKg2HgkpbdX7/RFYJoVWJxuRv5N9rckBHbX/tGzbGDg8cmaLYb4nCp8aVJqKissY1MUPpNKLKdOP/Smr3m/Yo2vvTljiczf' +
      'aW39f7DnX/CRM4hXc0EFxE/4iFuf/+iIiIibubu7+iJ7nl/XNBFQACRBIkt/wMJkTr6q8QQEoCGhOmwpVJpQgasa3KqWTyuHZh/q' +
      'OSwHP2b1DKPiyezQb1b/+2LEVgAPHVVVrDBx0l4q6nWGDvLH6dW9RtheEkcRCWVmy7Vg7FVVA0eobzISWNmxxM0FcKl0TMBlGVWl' +
      'B6hKtPXWpatrvW8QS1Us4JR+YrCsosJRTEmDF5jatXVz52Y0cXXxqKGOWm3IeoQb4WpJt1ljHTyvqTNRKuiSBESDE3JANLax1rDc' +
      'Fyo0TtE+0Qnw3s85mBlZH23k9Aajuu/WTbEmv4XvN5Xijy/Wl47yapuE7o+B/GC9DT3jjCgsAKEw6oA4yiZkFAzNY63/GhJUdCxo' +
      'EBBwTbUTsem5wucUrUrR06AAAAAXqBLo9tIoHDAHBJdfq2BGCtAt2cAjq9xi8ieuI1FE//tgxEYADRzVXaw86/HJHyjpmbMas2MG' +
      'qE/HbeEuiGCnbmU2dJzCd3cqutQl+YgPmYKbOmi0nrMqlUDsvJMdHQ3qjqHhq0kz3+M4BEzTS0fltDEH9Lg+1e0rMLLTO9kUYTZF' +
      '9tWAAAAAAAA7gSypimgQBgdFPOJdx3QILQeDCRsWupJ43LmzKzPVYc9+HbBH8bmMuwe28tFTXl+bcK3KpNqtEX4sSrlOZDMboqPX' +
      '5ENjzViUugp0XWi7nAnJr66Ta9v8nhVikrWfE0QoTybqldSsAAKArTZoFDw5FMHQh9DQ2LemGEgFFjGwM2EIXE6kMokNzCwClTmg' +
      'zIYmOMC3qTLa4Vqx//tgxFABjZDTP61lq8GaGScpth9AMLBrX8ZW9UDST9R6WIizUh3EgqHN/Zv894R08ndqYIsh1vTZruFgJGfj' +
      'j9//Ya//WG/rgAAADIA2a1SgUAMTGzOqkAiQ0BxUwEeBBwY6CnRGClrJ2xLBxABARbKXRObRsMqLSIEg+dgCRN9AySpEJWIm8kXm' +
      'oH5qXEwfE3/jgYC/Vn9V0mYKhieOU+L33uTd7e4vnW/970RaKit99AVkr6sabq3/qSPAAowIEmZIYATlQ1MbOjlhCGwcLGGloMOD' +
      'FTA1mNPZfmKXUZQVUpnRkLRrSOKDavLLMTnloWkCCLdTG/WmIP7cfFuEZl1WUBdk//tgxF6BjoT5NO29WIGpGOapvSl4q2vOavQW' +
      'DU49NgyLTkC3Wlg9ECOeSsZydr9vH4ER21X9SoAAA4CkcZeYOBmAHotCD6YlIAhcgAxlCDD48EOFgd337bx12LKKWUtU807zGWo8' +
      'p56YS/9IKANtVoHJtSSBs+5LpvUtaATDxd3Kz9lu5FjaARFik2P6ZUOLJ3nPkN/vVhwPUok+9gFGJU3UHFEOFZsWoGAiKkMhCFho' +
      'BU0YHKpoI2AwBroXSs15JSMh324E1TWWQowU9d6XlVshwEqOxqom42aSQfVksBNPtUeMWPggiunJ/HFlI3K6FQ0aRIzV0D8t5seP' +
      'Od+iPfHhK9gi//tixGcBjLDHNM3k7ZGpmOWJzKmyR9MCE4LcoMOigw4jjICYPDk0wKLRAPgKJgYyBYambEOBAcNCNQJgsbihAIyH' +
      'CRMqIQRrIsXswNEWbohwgUFFBGmjghDtmo4Vlx4WdWtXXQN26YFN0FeqzwLRCT7hCxhzJutQI286d0f/yNoAAHQAB4E0PDBRGHTA' +
      'ZnIx1kPGEwmiHAYASRjYAnndJJDwSHG/Xg2ElBywUXKScM5aRcUopI7kwqwFw6MM3EExK96Fc3NyCrjckpkELFfx17/C5jKioW6m' +
      '0srBcCxHzZZXQkS9T6qo0QCwAmEJtuhEbGdqBwn6bKvGWkhmwiYgVmAvQaaH2P/7YMR3gQ0YxyguaU2BoBilXc0deDAOIUc2nr2V' +
      'hU6RslAJLg4QSdCKV5ZqdgyDmgv6vFftimR6oqOT54SB5eS7KCgCaIWb1vT0i4vUAy7dbvpEImaRHW5c68RgAOAAFAIjMaIgKGLE' +
      'HHs6gaC2BiAeGBgKYvDRpQwGaVCn4kQsVS4mJpql55S9QspQ6AkQ2luXs8vKXVRATg3K0yO1Bs9jchpl+sZp4TAx0ucsf+AAvnvw' +
      '78uzrW3aA0Q59Z6zQsIIzeDyAPACgGUj/mBSCYQRIeTT6QGMtBkxqPQCUgaIzRRLOgnIOF7osnIvBYBiaCSLIIB7R7zh7bekijSp' +
      '9qMvRXVdy//7YMSHAwyMlSZNjXoBpRSkjc0tsDBlqvayyrQFa3SSIBcKc0XedjwlKQ2DXS7o6HFbRITB41fRJQAPC2DG5rcNHpc5' +
      '7rDZhrMfEAwKTzB4GMQF80sOT1iMMQAkOBQiEDIcCAVEVr0ZgwotNZ+a7lEMaausxgU+YoAlFZiZKDc6Cb2Gr7i9/KMGbNTm/z+g' +
      'mL/Jram/nzuAYC63xxaViGoBkAJhy8zCDAiHMqLc4tdDxaZMqjIwWjDCaVMNG0zgqDOkZAgcQS0pOeDixEAKBmYieix2QnBzokzu' +
      'daMQiOCxJZ2DoigSRS3Du6z0c5QSUwhF+8t77WMhkhYhxW7meEQKqpsivf/7YMSYA4x8lSJOZO2BmZKjyc0ZsJV6hDIgoiy0TDMP' +
      'AQH5sKBxuaIZhWLphKEIGFkwZDUxIAU4rDYOIIvMOjzGDiIAChYcmoiBSyVMoJoEQODqj0wa90HBQlYy2zd7L9mzumbH9JQD4EmX' +
      'ugbqRasqr2XTZ5084qBqIEABpgkqRhvwEbD+G0Up5agYcvmvM5mWEYTDpqaGnBpIYYE4sHHqMlAWPmCgIEGXEZHokG5k1yTkDJfT' +
      '1YAYa1xDNileqWlhl9JZPYw7AE+uwD6OZNlRmNu7FmvpvXPY39mz/b//2bMACCXd+kmVps5IPBZACmgMB4ktHPUNEgAHbB0KQxC3' +
      '0FN9hf/7YMSqg0zolxxOaK2BihLjid1JqcmsDDn0+8VUU353Kxnca0gmJTQMBp9vluLm2CiQ7pfz7vp/R//+n6YSQAJg9izITG4e' +
      'DFUcDTA7Dk4bAEKRgKGZguW5CX5ioZBpCWJgqBg8FpWNEoyRYYWKGMVggSXjgwA6m5ReLvpYZ03oGAwdlHkZYzEcf1i4f3RAEsH3' +
      '2TsucNSxFqT0TvaEn6xBBIiKjdVZjOKDMHg41zIAPcQMNTJhlMqBAyC3zAgzOosAaG4kJgMBXQoEJDRpW/YyFHnSwZ1dKzWZZTxj' +
      'HKeACHeuCCKqf/EM/t+kMI6xzQAeFp4tXc8Tmkr/Xv6v/cu36P9HU//7YsS9gAz4lRhN8anBLA+m6ZeprPb11SEAEn8YAKsnwSaG' +
      'G2bVW0bBW5pAxGM0kYRcxhKSmFS2dUEwKDIQKBGCRYUAYWgYFg4QQ+YOFgQVkOpoQoCQO49GpTPOqGACf1HFCo1ANik5VdXL9XFz' +
      'Kf5+8MrPmpEBk1rQQKOs2pPgg3njWpjlkKa67NHS271+SRmtkWMkGwwsz1IYAQZn9mm1RUfdLphwCGSwOY1J5jhokUGOvjTXARMG' +
      'CCJwNA1HmhQwQzFnOQBtyrJfG7lBZlC57/zS1asSs1sdO1klgkB31U9tDrS174S2W2fVRTR3Kr2YvWhZ5Om1ZR8Yw917ssoRAGBf' +
      'jor/+2DE3IMMWH0YTumtQZ2M4snNPZCJHqcZXkWQsccegWYZjKCBM27VAOmfeynl3hQHmECRZIxkVCoMPBoFDYeAKUNFjLzOGtB+' +
      'WPwz9r7vRVFyjp6FDaUTNuvhx48/7grdIurQDRsQAEqfDp+jvWSNb1VoSKZ1/FRc6YrZXePk0ukGITPknKsiiRVZYautRisaNhZk' +
      'ZCDpsozmY+yZbIxk8cg0fGNkEEDc26Cztg6Eh4CQalub0EYACXnHRj2q6K1EKM/ma1paPVyLq4KhYitRAW+k8Hc6m39ZKFbIwKwJ' +
      'uAPrQtFyEekjFLwmT7dyeKbKarQgTG0WlMThhRUTC+pdFTaTcKD/+2DE7wMPcHMSTPeCAa+Q4snNKXCCOR8xtMMRGDTzw9Y0CAcg' +
      'GmdWGgkHjoFW+moosnqDhjZ1jF1ZSQg0YYBJSLy4rDZl/qPWMoY5TxsR6rl974Jg7yoScFigiEgfUkHRIFEu6hl7PVzD8I6G1o4G' +
      '/uZbvxc4XmmS5cIsGELGpkDD6Y1rsYqDedBCEChREiEMOSLMJkqM3QNOAQIMAQCMBAZVWOoVFQg8xMWcaeBD6UJCEBaEmBrMBYLn' +
      '1kml4cMefbNwNyPr1fvAczrPnkrLTNaeutYpHwVHHiTZAPijAg+5q20sZbampGKNI4nHMCYX1232iRRMQvaRLHEg9a5SKARhYhH/' +
      '+2DE8wOP2GcQTPdiQceMoknNPZDgRXMTxOMlDIMaJ4O+EsyYIjBgQMFAExnSDAaDNeLRYUEg4QkDYg2NgUKZITarIk1T8wlIwPK3' +
      'oiUTijM7+PGmWZVy1ygnqTeqrCZbn+GFg+FAwJXChza5oq0uwc9V63xw9zgKpQV7lY1yB9UuFxDDa3cQnlhYVzBWZY4Vb5qyJLcz' +
      'K2hqzZ5tB9bZCaAQEQqjDYgyocP4RwMGlqWIg4uZIj8gt0RhbyQaZYWy5xQVHyBOmxmyTalVp2fXQLvexI4YBDogPU26ZZ/eu7Pi' +
      '/dsyxldGTyDZjfvjEtfHQAINNRo5HiYCZ9m+YhH2ag3Ee2n/+2LE8oMNLGUabennQhkRIcndPZDqY8gWYPigIQpChfGdSWG8qmmH' +
      'YKGFIHGQjZlQ0YKDgZdBya0kQPICNxQKNZtk0rzX3AHgRotZDStf4n/f3j+O5vfPzZjPY44ZfK4KmH+kKLFHurDV79poWbYclkzN' +
      'j2XrxWMiyrWyoa3yiymCM4obpkbUiRjZbtDXvTShjLgnXi6twPsGJIlXSPJoYMmlmKckhZ80OBh2ASXCC6YFEpnBFnu08Y1AAcNS' +
      'YCBqo8CSDWtB5fEohRUxFlHHkVldLdkSn/q4Mw3sR+I134hZloaCbwGk0JmbBfLxXNrEoowiLiiBuLClFEwp6Rc+kQgJ7iaS//tg' +
      'xPMDECBvDk7zRMGNjKLJra0gS2ANN42tS85UlyoUAGGjQ8KixjtBmu0mddHZkNEGNQI8JgwCGCS6ZcQ5xhLKChASYcXVDoK3JNw8' +
      'KWItRsC6U5WHcFZCprgCLRYp/O1BL2aTzz6VSK+g0U2mlXBFqUbXjqCV4adGi9mzUg4tRNaUDblHcut7Us1iQlAaJiLhLzBxwQeN' +
      'nJs6EmgCIwCIjBYlISyYqGRy4mhgdHg6FAA0dMMiFIjI4MtOU7IWAYpnEZLOXZc5d6vhKA2WKxEqWQfRmSmfj3IsF8MKahC1lWIW' +
      'KrUq8BJFdRg1YSmRagiqbSDZyLrh9oReIgE/XZLqQLJq//tgxPiDEnVPBg7sbYHeDKGFzRmg4m6pxuOAYIHLDXiAO8BQlI9+VKRU' +
      'oasDKnHfFxoPddt+SK9km7fyk27FzjlVCzLtBOpucMEcJYdfMMWqb/HyU27sSf8fu+yDymnf/9B2a/apTENt9lJfzeI+2qe1JINP' +
      'S1XqsLw5v3vZULUNG2NL5MyqIyumDTE4NzF0zMMAx1KpwY4JGUmZ+qs0QwoIZGHLg8KJjGEAUOpo28jA0SV8r49xlzceXMn1LeIl' +
      '9zITmOCVlIzY4uMI09jPt7kV5vkxPqc5vSh/fzMyeF2XzKuWXdF283PWTWHw8+70cW9g16mYmyjN5bdrAEaTkeUxM+FE//tgxOqD' +
      'DbBjDk5hbIHSEGHJzJWgwRdDR++NlxUxENDJlY0cLMSXgC2ndGQKPTCxsABxlwO3UWJTCRGVAgifppJgDGxzOcgp5twO51/PFpTh' +
      'R3KhKWYcjUlfeVDPzdqLha4ciZTMbPVXIkjelT8PAdII7s3392YuGjsb3Fdsms+1luy/zv2lFtB1KyIrM18GYYFbFh68kaMXgsFM' +
      'E2cpDiKHMRikUbghmZNAJQT4LwcJKoRQIMXqMq7TepBkgnBbLByR40keTNBHfyrNe4ZeRlghZ+6vfeS6FPW1KEoVfIuwk49qNLXa' +
      'ljZeAFDj4sMewXKhhjwjUaNmoqgD0vUXTEFNRTMu//tgxPGADXRvIO0kUmn5qGGJzYz5MTAwqqqqqqqqqqqqAABihSrBwwZgL5pV' +
      'km9T2etD5nMBGgLG0wGnKHciGHclUEIUab4KrKDKyAAK5oGDlDiDBEddS3KYM/CTtnv/dvD0RFQhiHKFndqpE1NQgsRUVp1mQi72' +
      'Ks7kTRjoWuKn7uyu7I76T9XSxbMrEkWrE0e6mZDSvY0qPOyo9YwXN0lzmO51InUAAJLKt/tskzR8F/HuIgPotxpE+P02jzZlwiTg' +
      'mc1YfZsX2lkHgnFmJLLMaG0tfu439v0qj2/OV3/brZ47//TVHnSvAtWaKgBqxunn9ue05BkM8mc2II5TBfU2QPOt//tixPSDEJDP' +
      'Bi5sZ8m6DaHJzSToDjOyMw5DJRY2YFQlhxmGFDPTBDUOG2cGpFzBJ946R3ZU6zF8u5MRnB8gaglHngZg7DeVgKppKRp360q7YV1g' +
      'WkAU+H6MW5F3vM5+5lx1oIvGxdIsXGQ5ErX6j/5b/EGfKj7GugUVXcr4p7F/qDj6+akoNe6W7GMlSpS3/+lQWsrIo1EjBwYMozCL' +
      'Q9pYMaMxGAGUC5h6yOlopZOcAkTQSLZU+i67SVC/qhzbniHWcPBL7nb/psLja4Eqv0r+fQ19Povbm+U3qf/hCF2t/9/0a3hML/rk' +
      'WIFfhGrpBi2+03+VcWqc77/JX7elVRWyJRy6YP/7YMTqgBDJWwZOaKfI+4mltPSVzGnGVRwFGjwCznNDRijB1jGTzQgD5DlUgUBb' +
      '8rOtRWK3CkS2nLZlCF+PUVCgYLIpj6EZyrWIOilV51q04irmo6mS22lerUK5lIdn11f9iqesiWP7o65Vbpcisj0rrLVyoucg7iiN' +
      'P9/wZ1A5aSciAADCxthpnhjQLmnD4YEuxpNehiYNlZN2PNtDPasNAdAIYKhEZRAIWDVeX9kKE9T1wzpGxuZ3WkgaLMrgTYqMQqTj' +
      'CaNvRWq5r2dDEyqMTZndDNlVPI0yVzU9tEVKaG6KjGdvZtqK0o8lYr5ZNO/gQMMivTzwzYpT69/fSgRFYOPjcP/7YMT/gxNZKP4O' +
      'bMfJswmhibwZWYBM3gIzmEDPgyO5uEEIM1pQMIgTGSA3sWE7IwMJAAKyMacWDLAFypsgD5XBJigVF8aledoMoz//L/YrGOQwIE7D' +
      '0oSHnx/do3BmKOpt1Mz3KX8vRb2+C/70dXYnzfnRYgZ4P9W9HlqP5KG8Ab01zIyaxpKewOmxjiy1Q0g1n8M+Vy15k6UeKfgJ+MyW' +
      'MI6Csg2LM0bpfIVAEABPViDqqW+zlocwjfcMygJhR8Ta2/5HpoDTjFDfOSVyC01XPMpQdsz3m9pbVBL3DdSm/l1DMX8A79qZaEd5' +
      'TL27sReqeI8ykQxRTvPa28KKAEOVEScYzf/7YMTzgw6dUQpN6KWJ7iZgyc0U8eSzLkTNeSUz6XDZ6aMRIkRoYyA2DBwXONC4xICi' +
      'qE35DdkpUmyJ99hxRX0yBUnt1M1pDJBm/BXESwMcKXZk3QXYcJ4mcak2CsFQgRx3IyVVct3yPenJKkZiaSHHNOw7PKzIyiNs811m' +
      'x/zp9TP6b0j0ZgOmvYDktBYZ9kECQhWsoVYeayZ8tGrs53ZycjAacSSNixhHbxlHRvFq5EyIHLYKcv4pCcR2eS4FAeyVjBDkXXpo' +
      'mf0FrTXby8QKv/wflfVFt8Vl+Hd/1JzmCd2tU8sVQYTIfvqxT2zvo/7YbucO4CCf+AXkgKW98WoASsnNfP/7YsTzAw+81wRObGfJ' +
      'wpThSb0M6aoAFkkDTUauKZyheGTC6ERoxQKTK5uM9DY4eHSQLiMOoBDiJQkQksvbUDJgZ8yUpvlbCi+T1dZayN2z5mjrWwMpS0Pq' +
      'O8M3kB9VuPsjMZmbqIaFTur9OteEjEti5zhShQTUH6Yz357dla/Y/0Tn/8YYuTO4ldB2aLrxO/ulqyRmsiWSiCxSQdxkd8UfiQaY' +
      'wSYkHTMDqXPNxXqZDfkQcZfNumaftnSQt51jp2F2Jxa5daTZ6UUKMbFBPQowx6zNaEOVrIFnXbGtousTJyNCrdNLFdtZ1WsZWrF5' +
      'V9Q4aEZnL0dRVGvKYOuDVFY0MXMGTTb/+2DE9AMQiXcALmRs2bQMIQm9DLEC87AUMMAAMDqajIEpNtEEN9GVqfAMHYYC8BihX+D2' +
      '1KjrkpcVGJiBlCBsxWiLEY1OTr7HLrGusIssLccd3oiGTBv0TxPHwSNDyLt9SdPVqRa/tTWVc/76auO7D8ONe46o1zw+xIAAsEXj' +
      'iPOb+AmZzxqIKbDenMOo0vmB2JnPGaw0HbOJEAGPACioGUUHHjMYnPEBlCrx0fjugzt0NLN18O0IlM10C2DUYnUvBlqkCR1FnNfG' +
      'aJuUZdyXJabuZpyGKrqHMz1sYf81dYVh1ahq5FTq03zRbND1HNTBxFO9GuccEs/h7zV3k2LgYuteblD/+2DE8wMQYP8ALmRtGWAH' +
      'oYmsiOgqABWhpRqU5pSqaYxm5UR18S8AEMzNjYwN1MTBDiRtDuX7QRBh1WuUwWsVRRTYON8Yw5QQiJmZHIyoV3WazI5ZmVk0Tdb7' +
      'yVLsyJs1Hkd5UPuhqpseOvzr1b+NXt3Wp53v73T8Sp00XXoyvHy9JY7OoY1//sEFWGnC2/5tIuc3emL1p+KudGlAVYMDWDNGs1tD' +
      'ORMntIghPUucGA7JU+r7OksOgYVq6Ty1DKrOd85lCLaEZ0m1dJHymVXr/v5EMdjMeflHzp7Q8rE15r5HnKfsWozXTKZZWe5ZtNvP' +
      'J0sIumRpqbtIf0coAJyjiPXVFqH/+2DE/YMQBXcETOxjwiyxH8m8DdlrcbOcXDQVEJOjn0Q69ZNVGTM50x4xORYz3iwCBxi4MkMC' +
      'lFhDDw4QxIRNPmmBxdho3DCkReY2r4VjmjqHH00jPZ2hQTR5JtbtDfEpp01jHMRWsRB5rN4SJJNh8sOFgiC7jTBQWeacIIGMIgQc' +
      'gLwKTdU+d7Rm3Mf//o7QWSU1CeFxsR/kDpAKSIIuEhsGHzHDTBnDQmDpIeIiwwkO5sNMvvqKyPBIHD7nqRELg2tplKgRXYLkiRV8' +
      'jeXQEkIZO0EGUA60+5IAc8yQeTdCegRKETg5BeOhejEY5ClgWtpGNWRVA8OlWtDgCY9pGSsR2Kb/+2DE74MOaOsGTeCsieOt4Emz' +
      'DkgfRoGWJxikoYDTGIXxsrEdqrmGhZhYEXDOqi+ampaSgVImzYKbY5rAQpveMaJ7IaZHw6x07kUDV1KRGOptJE7giSFVK6/mrkyu' +
      'ZesMuVgoz7Lp6KYPM/KQGRGdQspWvA1KLhvOZmMZIDQn/xKLagPLWPTqGlZosAAQocxjJjgglOPHwyIMASdhGcaNnEpKeeVFAkKC' +
      '6gA8kDQErpJWYJRaBsx4x7qb3Zyn7e/7a+iHP0XgrE6kr+cauW2sBXPNzpLPy3fsenlmzubEUBq6PuqWfAlUrjqyCZLLmgSVXf8U' +
      'ZkAHWphIiVFtzX6fFu5wL2b/+2LE8QMPsLz+DZhyQZcHYU2N6ED98QERcWUYOYmZCHGmBxoMAfCqdxeZBOZbWZnAapCd5AWyGSFM' +
      'iGtyClBslpNAyJhd+AiJRZNpZMjPkntk17xyI8JvqnMaOqwuuPJL5if11M83f/722KUFuf632/jteu92ts89DzGag3kVzO3mykU/' +
      'TPVI1CTkzFPVNaUzas7TYCtzKAgCcMgMMWONYAOEJZWorbSSjb6stvL7hPrM5nCp07lGsu2mWKUmzpVe1IyPy5F3pnadhXIuSFpu' +
      'bbN2ZsT8/7+3SIn7lmDhpa/apWXmR5Gd7kXkb/VjaF2CGnAP/LjF8LOlEmkCAy9Tf0E7trOZ//tgxPeD0CFu/i3gbIH7Hp/BzYz5' +
      'NDq7858mO+9NzoMYvP1qP7NNObECImIlaIiBNeIhzljAmQTYKRzbwTKICs3ihhGGMRyIGbRyR9Rhd8FLUxeeMeep7lSR9LIV55DN' +
      'neSzL+1e59//zVwYA4WHFgOGAAkCHAMDyElCknPhckJiiwAHykvSkaqALGgg3GiQMuJoTU4eh9t+TfyGpLQgFYibNSs9NTsTFWjn' +
      'WFQSIAwmzsvEqDZiN9QFLJ+gIFjiPKVrdldEMCIioRaKxOTiSoBDhISaEwSWRROJMS01E4lZHTUTknI4dLU6MHVNOiibYFDQWFGS' +
      'kiooUFYoihwoK1j+LB0o//tgxO+CDgiBBE3oZYnLLeGZnQx9Lli2SGioOWLBxwqFjiwVFDYUVE2TNGxYWWJIbPNliwwcKljY8e42' +
      'WLzjzTptZdc86aEqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqR4ACtA2QzgNoSwYZBC5nAeaWMknQ+R3EZIAO8kAWA+KBzCB4ZJEicWYTQWAgZFQTMgEVFWGXioqzWKivFRRpoeKi' +
      'zTQ8UFupv/+LWJGCwuxLhYVZxVnXTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxPYDkpjM/g3pJ0JlkuBFlhoJVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVV//tixLKDytxEqsewzgAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==',
    'perder.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      'nLq+tDuDBA9DU6RnBj72lNE0pGRDOEz9LqtqMKaA3jiOIVxWcXvy2Ov+t3v+f7uth96veb+1f+Z0zWkxG+5ZZn6G2U/fOd/oDtJE' +
      'lyqe7BZ16AckXwMxwB/jBTPRQFwxCIbQbvIatdFPSynuS1mYTdaK5Ffo3L/2f6Xb+n1MVmLiEl0b95i72aox+A4wqHoy6Iw/MOcw' +
      'RGEzaIYyu3w2bGUy/H0xsHr/+2LE+oPQ/Nj+LuzHkfudX8HdDTAx7F8yLCsxWAswqIcwxDcSGSFmA4CJUA5rHkl3FmVKoxXptSiY' +
      '3hdr29drUcoqz1SkszlPK79S3byl3Mr2GW72dBW1f+z+q+Fnt3CpzdW3d/eqvd0dqnp6+O6XfMcr29WAECSbkHAaCptTTzKCRAuh' +
      '73JNTqErN/STdbssr1qPWf//R2pAABAAAQwwJUwGOIZDx1kQsQSSAW/MHDgymSFVUdYPMFCR4wKBWDF/RwAE8sH04E5AKxGpjYOQ' +
      'zBRjnB2upCS48yYXAU4JMHsLHfKBu9gqIngwYjQxfZ0zdRoXExPCiMMNJWQavpn0GZ49hxD3//tgxOOCDtR7Ak5oZ0kEhmNprLBc' +
      'IA4R+Huuv9BkzdSCCbksPUiGBLF0kS4W11v+7bsgt01D2Ky4XSSJ6ZKk4yLfff7WZfdNTILd5qSJgXy8TSYxeMTp42JIz/////eh' +
      'dNTNu3b/mhdMjM2LpxRsXTE0Pl46XDUvHUxBTUUzLjEwMKqqAEsAYAQGiaaEUilrYxjSwWDSgYBBWyRIouRIotVeaqvMscSntVeS' +
      'JEKgq4Gg4DR4SuKnUrBatQNHQaiUNiVyg6o9s4KvxEeLPgqs7+IuVDZU6oGlB3ksSvywc4K3f+s7wapMQU1FMy4xMDCqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqq//tgxP+AFEjS+hXcAANDReIbONAAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxLiDzDBs+DyTAAAAADSAAAAEqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq' +
      'qqqqqqqqqqqqqqqq',
    'empate.mp3': 'data:audio/mpeg;base64,' +
      'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYzLjE2LjEwMAAAAAAAAAAAAAAA//tgxAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8A' +
      'AAAUAAAVbgAYGBgYJCQkJCQwMDAwMDw8PDw8SUlJSUlVVVVVVWFhYWFhbW1tbW15eXl5eYaGhoaGkpKSkpKenp6enqqqqqqqtra2' +
      'trbDw8PDw8/Pz8/P29vb29vn5+fn5/Pz8/Pz//////8AAAAATGF2YzYzLjI0AAAAAAAAAAAAAAAAJALIAAAAAAAAFW7m7W+CAAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAA//tgxAAACrym+lSRgAI4Jyu3MPACAAGgAAgSRIwDgDA2GwwgyfUFBJgAIocDAwN9ziIiIgGLOJu+76IiFUQq7v///7/u' +
      '4G8AxbwQl3/UCBRycMSgIFHawQ/wxUCFYPn4IOEAIGU/BAEATD7QiDRbcQjFRaFRrQrAVK7dGXErrqeeBJejZCW7SuXg6kvSZsbg' +
      'C1IwQM02SlDnE0LBZJM9FHJEQsWxgU8F32N5LHzuRwnMiCrpUyhuvq//fwW9C1AhkXP3CpT4iRPpwrvKMzHfxczS6aqf0+6a2jId' +
      '5mPf8R7TP/+v/////1qI4SS50/1JmD8WtrEBn//SwDCNAAAAEmEPrCtx//tixAYAjsEtU72WgAnNFKk1t5m5hpIcGXGwOv3ckbPN' +
      'OTAryw/dfYL4Ti6xdPCeEY+UmGoLsW1M4fDxeZJZRGCL6SJgTVJstMnEmpJJIyHOq6mKzdWzlZqvMVHr0zU12Wq2o3NjU1dJS3V0' +
      'bfpIdc52qRfXOtspNBIxBWXKouAIgwAFcGpy6OpqiANFYAxgEkDclY4mw0HDb5TZ7pJTg62tmf5UwD0KydyZCMD1uOob2ESqNCa4' +
      'OT+PVyevcXJKyVthFC+ha/bkKfQszQAS0p7gxpW58g21dnbRndJgC3tTf/LyyiWox1+QeWOYhaM/29dqwAAAAXRa23AtiQjphesa' +
      '0ZuZVf/7YMQJgY+4yz7tvXMJuqHotaeOaOFgqvhCJKWxS3I3eSG7ImuvE2UeLxoBWFpmVgMQ0a2cUWDdC4YdwoIS8+y1Z2J+Wwlq' +
      'xHiMr8j/K32gE299YXAmG84dXemNex8pm5rcbD5Ptbic3+a0Avor/4pf/I6eybsEQne7UG1IlpyWgBgzcROatFnkBIWwFCN2nhlE' +
      'hXwHD4OobfGGGLEOZLtWZMYwIr1Wv2qgyXviRlcehN1N69QlA7eSRV5E13vEYsK1beGJhtr+E5SfXtmLPf6zkM6xqCvw5/inMWKO' +
      'mbflrf73M6tIt6onc3ZW0YL1gEAAAABSCzPRkoJTGRkEeh1IG/jBH//7YMQLAQ/kzTlN5RFJ1RZnKbyxOWepWIormqOFHqBUxsyi' +
      'q2mlDXguUe7qcN2Py9wgyqRUkmmLKKoQFFOayZ8nDK692mUWYnet5S6oIQoG196aT6kGOFvIGoFis78RMXQhovjUHWt1/3kplFPl' +
      '0pzvNeRLQXr6Y0/V+G1frcBAABKwEORNhBgIOBAgxd4PrA1dxtwugFsf+R5eSbiwoOdqTrTjhwejqMrtvLLzlpkC3jm09ivLGBJB' +
      'vzPV6FkTGZ9yNgljk5RdRSB4bO9i8IVNrzhfTf3X92rlK4dnv/lGPh0cS/stXOe+XL/9EEn29CblnMqAAAAKgEVllkzkKCoYZ+XH' +
      'vv/7YMQIg49IyzLtvHiB0RkmTbYPEVjnJIQCh2ChiYmOOQ5UaVOqgBld44vB7eN4aEFJD4SuVjAcLKymj9Xq86xAaGH8xnbsAIHT' +
      'byjOTktsefTpXimnjDbcaAxLeceCbqMj3lv22LnddUGM1JBRYY2BGZRx2cfAhoLEfHbHYwOAOq15mqXIyAmKIRwoWwJ2V1wE3hxw' +
      'sJBENSx0lbiJIdF4H2WmhOMTC2PQ26zmiMAIhVxXdppdBaQw8GvxUm4hVdb6XSoRNghSPoi6rhYlsYRv73jQnbg6hflb87fIyPHc' +
      'j9s5Ygg/YDynV3ayVJumq/0EaoAAACSAS2GqIKpBQlVQ7QNCk//7YsQJAA+ZFUrsMNVJ1CMrNYeks3Injf5WWAp25OTE1H4fuVIN' +
      'Z23+d5nbIHhwD54ZnA8DGz5MJaZCMC8THCuvfitCYRWWiOra7IOyq+82c3NvjDn8oP2jEXkkMhYftHJs6VInXiJEfKxgDbxSDlKO' +
      'NT7GnInS3iLzcb/aVQuegksJIAFGXAUCh8EATJRBuYkwkaBmJymwt4+XAarKxLkYjddPMB5/kZrMGTzs7OdZ8YwPQ7yFPPIyy6QM' +
      'IlXJIvTTUvq3/2Oe7GhktIyVD5iaqiqqj04lVlzN0qCMbJUiqiJY2zu8zay4uQ59/rVLgqzRFtg2wAAAAAwZ0kKFwQ2XNB8iYUL/' +
      '+2DECIGOhKM/LeXlyZkZKLW2DlhmUEPCB7j9PoSCnQ4s+GnCFj4DSpa4ZYb9RKHBQRujlRVD15rKpAeU6wsTUiG+/Je/dK508NaZ' +
      'gWmCjK802sCbfZ1B+41ZPR410fQe99nvEPYpVqdn+X+2b7WvlMfM+3ld9tTwAAXQHmQcWDMeJQl0FhFEUgEB5Ja3PKoDzLOYwWx6' +
      'Or2oUpIhBk0ka2jdg3bT2MT02sQRJrbS5EeKRyfTtj2ohfqoIqMZjBc3opJBTSIqn0j7et+VzNzFqB4XiIMBipSgAiRPivN1oAAA' +
      'AAAALoD9M1ixkQwGxscRlKpIDQFtl/kgAYOCxiKWkoIAcCr/+2DEEwGNFPNFrbBywaATZ2XNMLgmrKYIspzZlV+EcoKCqT5UcvIT' +
      '3dyyJ1GdYymvbd41IMGUqTARiSP7eClILXqrPzWkqkBMbNs0bMu3yhj1SzBVKp1eAA4S9rDXySjHLAqYcARKEAi4TLRl3VHTalGn' +
      'wc/Re+YLK06g1LKX5Aw1q8H1lg3XsnC815anA+oOWSc8ufDo9iNXzxe3Fd2Z3t67EHUdyKdlq7tAmqaCoQtEI+cA51rm+sSBNNXa' +
      'SHqAAAAAEAFSgM5UOaSYOkxmQjqjHgS8RHe68aHRx7x5aNTsHBStd1PGZTKHiSqb6ZzcSXR0kbkiQBAGyoIYZNew8WloTXL/+2DE' +
      'IoFNENc9rmUFwYqU5222DlhOf3Y7eZm8TLeXFvpwlbx9cSsT0t1N/FUPpRE+sASw0ESduaoAACoCWugUxHsNpCQ4WJh0LhIKdrzk' +
      'qqGTAe6SWhw7RRTTUYxPOqj7Y0rAKRIT4iKn4xqHdfiHEmaXmJyc02PtprRmUVHPWMImJEfl7eHUMcPh2s6IxMmGtYjB11AseaFB' +
      'ldWAAAAAAnQH9a02YwfDAOOwwBBgNEYZOYoNb0ZwETh6TNnB15fA8qLt16SgQqotyeCbLn5KLXc7UEA0VLCsDKBUhaCHJpUVweuj' +
      'TVLxaMUzY2+MRvukGpdLTGrfF7V/t/7UV1zHe/acAnb/+2LENIGMvJE3TmEHyZAQJg3MsTEssIYzVx80EEQmEIIEIvMoAprzaiFA' +
      'FrRl4E7SwpH9w6FBHejMuT2jsTvDILuuR1kTuTVVqgMY3Ua3vXOnjr+5Dqr39Yg2+uTZTKEFz8Jw8t5gW9WotNFNqv/s/GTf7Fv2' +
      'ABgMYGcQwzBo6DEpVaCwSFBkYFZMAQsHa0RJFusDL6AciDgkoXcWZXqzt1EuHbnnZgJY8Dwcp2og/cWYcnhFNx+3ypR2KAccMkWJ' +
      'xh49PdC2O4Oiak6+WZ7QYt3OO52xk4hlpqBN7rAmnjTkMAuk+iKCwESgNkhAMbhlNdZzMANWo8z0gAO9FdL/q3FgmHJl//tgxEgD' +
      'jOC9KE7pCcGbGeTJzKFxZAdPMQVDrCY915V8t7Rzboy383pp6TfAXSK0IIkoVdz9jTmWDTPh6VZW+raRhlUSVzO0WlVtNLlBKgL/' +
      'XxYCIagkYBAGSibmi0YCg6GCsPA6ZzgQBABZMMizokmdsOGCJt2T1vUn+Y9M60ghBIiFgO8KN1HMxlURrw0qofLQYGYsCEA5MLwJ' +
      '0CzBGakypmTVXrUZSd98d/j4J1C2Pvnz+9PWOgH/p2oMqZyKgwG/U0WXjEhJMGBYwuXzszAvirQISsz4Ad1j6AE6gBYU2jZRIxZL' +
      'KmfEoquF3IYT1eZy66hlFDtlxgtNGQBORKCAPQga//tgxFkDjRihHi7pKYmPEyOFzaT7QtnqtpCiT8lor1XV33VVBbm6ciamCXVU' +
      'nl8ahSlCozEilzVIPgAKIOJARFKdxsHDhIanSDxjEIeEbg+7WUKNiEIYE26kclAiIPDVp0tE8U1Imoaz+LT71gCpngNIZWWgknu+' +
      'nPkNxO68zeD+ejnV241u51awAsLlCThYcQVsb3m0t8rwOCoxSekDgSBh5BWaZkpndDaWaKIoJGzBJEIygEjZv5siOkG7phoY1pwn' +
      'CQbbaZyTdb2XFYsIy4ERJQXD8mHSs+L4qOjllx+f+cWMsUXFwSNhpACA45ElkVDqbNaPVQAUm95Vt7zCEs+INa4P//tgxGqDzMSX' +
      'Fg7ph8GCDyKB3bC4UpyjcrMoHJQDPDgqNDgIHcdSGGsxR3YYlTy6LUDhXGHtOMc7XXsxMgFmCoICI0RUcg6IKxdT2MC6HK/WV//d' +
      '7+j9dtunr3AAF9HFU2zCwUOyBkKkIFTQCsPcBhcdUUNmappUIiBwCbsMUVuAS3bJuAE8cEIWlFkuFbHDh0i8sSsyzsD8e/H/13LT' +
      'b46TCAh7XOqTX91n//u//Y/+nTf+tQAFpkcoQ9MLS4NiBhInFgNMKbgYPumi2nOYuKy1kYFHDgQ920k2TC0FD0delIKM0UMoCmzw' +
      'xYEolBcHhK4nFCSZPJVSDUUMbin91q7vFTwY//tgxH8DCpRdHm3kxYFjkCKJzTCocbCq3NySu3v1fros2+7//d1ggL02o8FwOFME' +
      'ayBohKhzxIibD9pqCWYyZBXKjWQOlzWtGXxguaZQZDuEBjQmjhmUr7hPDRIHzTDN2UGHKOgvxptDizYEnxVYiUeKkrv3L9Sl69MZ' +
      '2/aox91ST1HsT/2qHkW79M4ZYrDxXLMD4SOQs9JclUQ4SzfbiPgSCERBTXlUK1HS7zZlCDGhV+ohAgh2a8VERjksIs7kdH8Z/rdo' +
      'd/V//jf+zpBArXTiRf0wLcjvJnMFgUPhMPGrbAZgQABcS8kDjhIKH5120JSJctQEYFrDyYBi7ZxOLC4+dS82//tixKADDCyBDk5t' +
      'JcGADeHJzSC4Fb2rZeTQDa7f6kav+nZssxNb1/ampH3//20VAAGnRXUlSYVq0dZiKYYhSCuwgVgLk4kOFR0AB8mlSGQLdPMms+ok' +
      'epcDUARq9wRsWfz7VG1nms5iQidJLBdhMcNwEphmtXt9Db/02v169DtFjaO653yvqyay2jWhYEUwWQpDTxBuMFkKEGDBh7qDBaHF' +
      'emCox5I2iNTkAaDCKsRBiCUWWJbfigcGwZ2sxqefMDRQRh6QdJBSSnTQqpZA+MJLTjFSpNsocABxN3K35af/3kU/Cknf3CTDjkrv' +
      '+/x3bw7zX0u/+c17tAIv1rw+OuPZrfX/8f/7YMS3gwjQbxpN5MOhR4xhyc0kqP4vigBZoOC14S3BiGg57+HxgeKJrAYMEoYeQ00A' +
      'GjpyIkyeKxQHIsAr5ghEGXbtkQ1nWN9DhpS5fBVv1Zi1q2+tQ1l4oge+6wgFEHBdFsG4pDcOLBiv0gc0aWqtZTU4qfYXARG0dYdI' +
      'uasg5ruTKNO/qELAsIhmAABIYK5rpo3hWGAaDCYeAAQEALK+UEMKBnc90pFGXFgEasbDQkmWuDoV/CCQU8q/7cOtD7HMu4rwKrDG' +
      'KnEV902Wkjht1vcXAnx9r16zUolVXv/T3NQ29fHW39KmMuObvodc2OQMpi771pgYaIwbFWvCpkCJLk0Eyv/7YMTjA4scWQpO6YVB' +
      '/g6gRe2kudtB3ZE9VBNFluiLi/2+ugCe8eAxqpUAwAzCaji4nQPHKIACDBJtOelYCkNXBLmjgYFoCYJIRYDKLdxIetiO4YPH+E5b' +
      'dhNKPrstWX/L3syW7pPP6MiOm9//JI5zQb2F5G58XpvyjZ6fzv1OdMyf2QmMr5Ka0tn2+eSWvTOptlzC6y8kLBgFwvMbSFMheXNN' +
      'keMqCIMZgRHAgMCQPgVlRgMKxgkJI0BcqT9FhQgEvytgGjjduAx0kCWKj+UkH0k53PN1c+/Q7p+dt65v/1X+6tA8MLFRSl7DOePo' +
      '2028g0Rwu29My4rZrW5ROvqYTjRXpf/7YMTug43YXwZO7WWCMx/fxe0g+PU2nQmVvVkpHF+Xuon1Ie6+IAABQKf0OCMuOFazASIz' +
      'EwBwwFwABEaojJRRHYiD2RkxG+hhYIMgI4DYLsF4AKwUI2maBRGQO8LACaiULexuMGVFAKsJMFyEB+PRE3Mzc3BaRBBGRNq/ny4g' +
      'ShmPMS4lx4jtHj/Ny+kaIMmOI4OYil4dpc/7JuboIGi0xwmBSJItJE6SpV/9N0FITRNzdRqSRfJI6eJE8XjIlv/+yDOtO6DGi005' +
      'NckTAunDckjcumJqTmL3////sprJumgggt030P/My8YmhdQNjI2MVl04iZJl5M1wAAAQlrq7MzaszP/7YsTogw59jwZOnHOB943g' +
      'AruAAMdCgICYUBAV2DAQSBo8s7rBWCsRHiwdWCudLHv4lOlTqgakc7/LHix5YKwVlj3/4NQaeJTv/1grTEFNRTMuMTAwVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DE6AAaii8WObaAAQqG4GeGMABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=',
    'clic.mp3': 'data:audio/mpeg;base64,' +
      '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',
    'acierto.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      'ds9lek8x0MT81kZnRp09nT1i9Ob66UXZFR0O2Q9GZVuDVSms1TfVEfRHRuYejq7W585FOZvasxqm9//7YsTvgI7Ylw8G65LCBS4g' +
      'QT6fQf8pRTZ+joAGALWndGqyBHZ6Q5+xnmalm1/zZYVMHQkwESDiUN3kVBkAeJdDDF2LsXYzhibO3Lf+X9lD+OQu9d7E2duXD8rm' +
      'lhAKAhwGhMQUfixnXp6lg402r/XqrZyVanhllIoRcn8mFYNDNSCaambsvTXN3X2pd0NFGxxxq2aWllMZhp2mvK3IpA0YadgTOjIH' +
      'wgdJEJSYTEnKl0y4K5kxkVkAxcouUXKQeSKZzDseYEisXCLJAYMAQAABgTodcaWVQdU1a6/NnGrKaWlDQiWyKipkiBug7e4gsV0q' +
      'vdey12PYyJWmAzjsOqo4Dx/SB33/+2DE7AMOGgsEKfS6AePBYEE+n0AvgNcBKiFBoOQCnBOSqWo1vreteuW1mQmFCMRhwojEwkI8' +
      'ImYfxZcWEIQhX7MPUkkmVRmiAjmgEyA7oFvI4tsdRV/1/RLp6SET1FXSrhK4s9Ya3SxbWdBoGjyA4JTpUBFg6DT6xh77MGv0+tyw' +
      '2KLNBfCykAJWXA40o5vJIcBY0GBQIWWUWUacBgQsDKLKLKLKAwMCAzDyiygMSBFmXFsWbKhl/ZSNWs/JlDAwUsssslllgMEGBgg6' +
      'UEDBBgYJ0eWSxyP/8yay//LLZZYDBAwYKyyyg4LCwsLirMWb/wKKijahYVxUUbULCrIqKCyPi1X/+2DE7wAMnMsPJodrwjUaIMEh' +
      'aXBMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVX/+2DE7YMNFOsARgZvwgYpE8jzDXhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=',
    'pista.mp3': 'data:audio/mpeg;base64,' +
      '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' +
      'RqKQ7O3/9jKiojs//6L////+zsYqIdnYxTDVIdvX7GERIYqKikO3Sxioipv6oqLohxwsUSEQkEQsOP/7YsToAwx4NwpM9EbCEj8f' +
      'wdQNuC45wapMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DE7AOOSJ78DmCoSeNAWMTBljlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=',
    'deshacer.mp3': 'data:audio/mpeg;base64,' +
      'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYzLjE2LjEwMAAAAAAAAAAAAAAA//tgxAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8A' +
      'AAAFAAAGHwBVVVVVVVVVVVVVVVVVVVVVVVVVgICAgICAgICAgICAgICAgICAgICqqqqqqqqqqqqqqqqqqqqqqqqqqtXV1dXV1dXV' +
      '1dXV1dXV1dXV1dXV//////////////////////////8AAAAATGF2YzYzLjI0AAAAAAAAAAAAAAAAJAR/AAAAAAAABh9GVfo6AAAA' +
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
      'AAAAAAAA//tgxAAACOQjQVWBgAJjHWj3NPABAACQAp+3YuOvdmBagwCMQC0CYDLH7jcbjcvp7eectBDgMP8EAQDFIPg+H+GP4g/O' +
      'eUOZAHwfB8+UBAEHflAQ///3cBn8PggAAAmy0XHX9pq9r7JAAb/0YMSchscR1JokYIGyo0AAeBBcA7qDyYxnDAcMS5C4JSqEFgC0' +
      'jopWwnyfCsSISI6i5K6C9igxxmiFljZ2adSyM0ffJGSdODHTEc/TlYVDbNa2sWBHGgqE4sSPaMVH1s1ri1mdGN6jeq+d9AjVxd7m' +
      'tfb/9Xzsi2wMkJk1FZY4d37RYRg4fPn//fo3JE1kICE4ENMnMO2EBE2A//tixAgAD2S/QBmngAHMkujXMPABEKkhgAZVeAkw8rBQ' +
      'yGXnMkTGBA9AhaPPMQ0GENw3j5cHJgHrFuRa6Q5WuUVUQ354l9SqeZnFzniP7apSRRNb5tf3iQ80zq+74iMNI0KNmuM1trVNf58H' +
      'cEESJkwBFkZzDp0JBIc3/liqGMZAIBBNwXzZ0FVG1hoMBmMUNaQM59m0AhC47N0EwFAZgJ8WT4wRMSABIGcuB0GTCjHgXwyGRRs8' +
      'dthPldVDHB/TXiUgvXsKMqILO4Q6R73pS3+M1j1flxx+x5IKiuHgcAARn//+VBUjjJP9+v+F//+G2Vh+6nUBpAj5ukirGDTZkoFa' +
      'cmtybP/7YMQJAA5ws0IZh4ACBiJnqzFAAIz4CiGzHIjDXaSacBGAXZrmUJs/UxPgrh4oSqIhpQFcrh/oWaBzsbf6QGa0kY/VNFVL' +
      'lia2L1tuDvLJEfvIUHFsapuDmtc19o00cHAuFjGwtCoqGwwDjf+KiIyaC7P/7UGgAAFOJIxGIBQIAQDZ0R6bhCmzeaam0jgxH/Nl' +
      'RiVFTf4dgDGhCaP4FEIgcDFCTUxbhAAE6hb8H7pKdHwsiC3IZYC30SxFklP8ScMbC5xSojkbyP/xcw6hkhjTMZkfv/8nRZw5Y5w6' +
      'SCDKlAl///yaNy6USqXjheKLl3/5AVCoBSRuAATckOC/zzD8yUcMCP/7YMQGgwt8SQJ9tgACETJchYYNOoTABAMNjCAsqAxa8MBg' +
      'YApuKjQ1UqZWx1dQLDuHohF9AJxdWKTptEuhceZB0KgIkODwVMtGIFXcK2dGaTqex/+r709KV7PYjRR99tGxiDQBgGwDE8zIW9ns' +
      'I1HlMRalPetY6jKoNSzpzF5yxESn1JWVmMB8dKsXLly6zSqvwMOFdSqr6szH9WEGbbL6JhrBVJerD2NjX6vWZmNVUKezZf6kql7F' +
      'hRPV81h4YdUJjjHtWOlqJhsd6pcVS7GdQomUgwpeCqAjQdHcQ/yJaR2SqzoCKwlVkuwM1AKDxGgPskxCsWTUbc1GVpwm5pCiKnDi' +
      '6v/7YMQOA8jotKTEgHhAAAA0gAAABDbmkKyqpxdhvNzflkuZGstjkasoIVDJkFhcV//4qKNgUVbNBUUb+oXZ/8WVTEFNRTMuMTAw' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV' +
      'VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=='
  };

  function efectoAudio(archivo, ganancia, origen, fuente) {
    return { ruta: 'src/recursos/comun/sonidos/' + archivo,
      datos: DATOS[archivo] || null,
      ganancia: ganancia, autor: 'Kenney (Kenney Vleugels)',
      licencia: 'CC0 1.0', origen: origen, fuente: fuente };
  }

  window.REGISTRO_RECURSOS = {
    'sonido-poner-x': efectoAudio('poner-x.mp3', 0.75,
      'Interface Sounds (pluck_002)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-poner-o': efectoAudio('poner-o.mp3', 0.75,
      'Interface Sounds (pluck_001)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-seleccionar': efectoAudio('seleccionar.mp3', 0.5,
      'Interface Sounds (select_002)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-mover': efectoAudio('mover.mp3', 0.85,
      'Interface Sounds (switch_001)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-bloqueado': efectoAudio('bloqueado.mp3', 0.55,
      'Interface Sounds (error_001)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-ganar': efectoAudio('ganar.mp3', 0.55,
      'Music Jingles (jingles_STEEL02)',
      'https://kenney.nl/assets/music-jingles'),
    'sonido-perder': efectoAudio('perder.mp3', 0.55,
      'Music Jingles (jingles_STEEL01)',
      'https://kenney.nl/assets/music-jingles'),
    'sonido-empate': efectoAudio('empate.mp3', 0.6,
      'Music Jingles (jingles_PIZZI00)',
      'https://kenney.nl/assets/music-jingles'),
    'sonido-clic': efectoAudio('clic.mp3', 0.7,
      'Interface Sounds (click_001)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-acierto': efectoAudio('acierto.mp3', 0.5,
      'Interface Sounds (confirmation_002)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-pista': efectoAudio('pista.mp3', 0.4,
      'Interface Sounds (question_001)',
      'https://kenney.nl/assets/interface-sounds'),
    'sonido-deshacer': efectoAudio('deshacer.mp3', 0.5,
      'Interface Sounds (back_002)',
      'https://kenney.nl/assets/interface-sounds'),
    /* Ganchos futuros sin asset: hoy suena el sintetizado. */
    'sonido-error': null,
    'sonido-fin': null,
    'musica-clasico': null  // -> src/recursos/comun/musica.mp3
  };

  window.rutaRecurso = function (nombre) {
    var entrada = (window.REGISTRO_RECURSOS || {})[nombre];
    if (!entrada) return null;
    return typeof entrada === 'string' ? entrada : entrada.ruta;
  };
})();

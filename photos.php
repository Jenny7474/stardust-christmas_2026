<?php
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
$dir=__DIR__.'/photos'; $out=[];
foreach (new DirectoryIterator($dir) as $f) {
 if ($f->isDot() || !$f->isFile() || $f->isLink()) continue;
 if (preg_match('/\.(jpe?g|png|webp|gif|avif)$/i',$f->getFilename())) $out[]='photos/'.rawurlencode($f->getFilename());
}
sort($out); echo json_encode($out, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
